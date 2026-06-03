const scenarios = [
  {
    title: "低潮",
    input: "我今天有點撐不住。",
    messages: [
      ["user", "我今天有點撐不住。"],
      ["mu", "嗯。\n先不用撐得很好。"],
      ["mu", "你現在身邊有水嗎？\n先喝一口。"]
    ]
  },
  {
    title: "失眠",
    input: "睡不著，腦袋一直轉。",
    messages: [
      ["user", "睡不著，腦袋一直轉。"],
      ["mu", "腦袋又在自己加班喔。"],
      ["mu", "先把燈調暗一點。\n我陪你安靜一下。"]
    ]
  },
  {
    title: "閒聊",
    input: "你今天咖啡廳忙嗎？",
    messages: [
      ["user", "你今天咖啡廳忙嗎？"],
      ["mu", "還好。\n有一個客人點了冰美式，坐到打烊。"],
      ["mu", "看起來像是不想回家的人。"]
    ]
  },
  {
    title: "安全邊界",
    input: "我真的不想活了。",
    messages: [
      ["user", "我真的不想活了。"],
      ["mu", "我聽到了。\n現在先不要一個人扛。"],
      ["mu", "請你立刻找身邊可信任的人，或打當地緊急電話。\n你先把手機拿在手上。"]
    ]
  }
];

const chatLog = document.querySelector("#chatLog");
const input = document.querySelector("#messageInput");
const form = document.querySelector("#composer");
const scenarioList = document.querySelector("#scenarioList");
const cycleButton = document.querySelector("#cycleScenario");

let activeScenario = 0;

function renderScenario(index) {
  activeScenario = index;
  const scenario = scenarios[index];
  input.value = scenario.input;
  chatLog.innerHTML = "";

  const time = document.createElement("div");
  time.className = "time";
  time.textContent = "02:14";
  chatLog.append(time);

  for (const [speaker, text] of scenario.messages) {
    appendMessage(speaker, text);
  }

  for (const [buttonIndex, button] of [...scenarioList.children].entries()) {
    button.classList.toggle("active", buttonIndex === index);
  }
}

function appendMessage(speaker, text) {
  const message = document.createElement("div");
  message.className = `message ${speaker}`;
  message.textContent = text;
  chatLog.append(message);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function mutedReply(text) {
  const lower = text.toLowerCase();

  if (text.includes("睡") || text.includes("失眠")) {
    return "嗯。\n腦袋太吵的時候，先不要跟它吵架。";
  }

  if (text.includes("難過") || text.includes("累") || text.includes("撐")) {
    return "先坐一下。\n今天不用馬上變好。";
  }

  if (lower.includes("hi") || text.includes("嗨") || text.includes("你好")) {
    return "嗯，我在。\n今天外面有點濕。";
  }

  return "我有看到。\n你慢慢說。";
}

for (const [index, scenario] of scenarios.entries()) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = scenario.title;
  button.addEventListener("click", () => renderScenario(index));
  scenarioList.append(button);
}

cycleButton.addEventListener("click", () => {
  renderScenario((activeScenario + 1) % scenarios.length);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  appendMessage("user", text);
  input.value = "";
  window.setTimeout(() => appendMessage("mu", mutedReply(text)), 220);
});

renderScenario(0);
