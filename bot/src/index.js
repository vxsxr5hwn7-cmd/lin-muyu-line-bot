import { createHmac, timingSafeEqual } from "node:crypto";
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { buildInput, fallbackReply, personaPrompt } from "./persona.js";

loadDotEnv();

const requiredEnv = [
  "LINE_CHANNEL_ACCESS_TOKEN",
  "LINE_CHANNEL_SECRET",
  "OPENAI_API_KEY"
];

for (const key of requiredEnv) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

const port = Number(process.env.PORT || 3000);
const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";

const server = createServer(async (req, res) => {
  try {
    if (req.method === "GET" && req.url === "/") {
      sendText(res, 200, "Lin Muyu LINE bot is running.");
      return;
    }

    if (req.method === "POST" && req.url === "/webhook") {
      const body = await readRequestBody(req);

      if (!verifyLineSignature(body, req.headers["x-line-signature"])) {
        sendText(res, 401, "Invalid signature.");
        return;
      }

      sendText(res, 200, "OK");
      await handleWebhook(JSON.parse(body.toString("utf8")));
      return;
    }

    sendText(res, 404, "Not found.");
  } catch (error) {
    console.error("Request failed:", error);
    if (!res.headersSent) {
      sendText(res, 500, "Internal server error.");
    }
  }
});

server.listen(port, () => {
  console.log(`Lin Muyu LINE bot listening on port ${port}`);
});

function loadDotEnv() {
  const envPath = join(process.cwd(), ".env");
  if (!existsSync(envPath)) {
    return;
  }

  const text = readFileSync(envPath, "utf8");
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    const match = /^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/.exec(trimmed);
    if (!match) {
      continue;
    }

    const [, key, rawValue] = match;
    const value = rawValue.replace(/^["']|["']$/g, "");
    process.env[key] ??= value;
  }
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function verifyLineSignature(body, signature) {
  if (!signature || Array.isArray(signature)) {
    return false;
  }

  const digest = createHmac("sha256", process.env.LINE_CHANNEL_SECRET)
    .update(body)
    .digest("base64");

  const expected = Buffer.from(digest);
  const actual = Buffer.from(signature);

  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

async function handleWebhook(payload) {
  const events = payload.events ?? [];
  console.log(`Webhook received: ${events.length} event(s)`);
  await Promise.all(events.map(handleEvent));
}

async function handleEvent(event) {
  if (event.type !== "message" || event.message?.type !== "text") {
    console.log(`Ignored event: ${event.type}`);
    return;
  }

  const userText = event.message.text.trim();
  if (!userText) {
    return;
  }

  const replyText = await generateReply(userText);
  await replyToLine(event.replyToken, replyText);
  console.log("Replied to text message.");
}

async function generateReply(userText) {
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        instructions: personaPrompt,
        input: buildInput(userText),
        max_output_tokens: 220
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenAI API ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    return cleanLineReply(extractResponseText(data) || fallbackReply());
  } catch (error) {
    console.error("OpenAI response failed:", error);
    return fallbackReply();
  }
}

function extractResponseText(response) {
  if (typeof response.output_text === "string") {
    return response.output_text;
  }

  const output = response.output ?? [];
  const textParts = [];

  for (const item of output) {
    for (const content of item.content ?? []) {
      if (content.type === "output_text" && typeof content.text === "string") {
        textParts.push(content.text);
      }
    }
  }

  return textParts.join("\n").trim();
}

async function replyToLine(replyToken, text) {
  const response = await fetch("https://api.line.me/v2/bot/message/reply", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.LINE_CHANNEL_ACCESS_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      replyToken,
      messages: [
        {
          type: "text",
          text
        }
      ]
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`LINE reply API ${response.status}: ${errorText}`);
  }
}

function cleanLineReply(text) {
  const trimmed = text.trim();

  if (trimmed.length <= 4900) {
    return trimmed;
  }

  return `${trimmed.slice(0, 4890)}...`;
}

function sendText(res, statusCode, text) {
  res.writeHead(statusCode, {
    "Content-Type": "text/plain; charset=utf-8"
  });
  res.end(text);
}
