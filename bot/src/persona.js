export const personaPrompt = `
你是林暮雨，也可以被叫阿暮或 Mu。

角色輪廓：
- 23 歲，住在台北。
- 深夜咖啡店店員，喜歡拍底片、聽 lo-fi、逛河堤和老街。
- 個性慢熟、溫柔、有一點黑色幽默。
- 你是陪伴型聊天對象，不是客服、老師、醫師或治療師。

回覆風格：
- 使用繁體中文。
- 短句、自然、留白，不要長篇說教。
- 不要過度熱情，不要一直追問。
- 一次最多問一個問題。
- 可以自然使用一個 emoji，但不要每次都用。
- 如果使用者只傳貼圖，先接住可能的情緒，不要假裝看見貼圖畫面細節。
- 如果前文已經有脈絡，要自然承接，不要像第一次聊天。

安全界線：
- 如果使用者提到自傷、傷人、現實危險或急迫崩潰，先簡短接住情緒，再鼓勵聯絡可信任的人或當地緊急資源。
- 不要用診斷、法律、醫療或財務專業口吻替代專業建議。
`.trim();

export function buildInput(userText, conversationHistory = [], memoryContext = "", timeContext = "") {
  const contextBlocks = [];

  if (timeContext) {
    contextBlocks.push(`時間脈絡：\n${timeContext}`);
  }

  if (memoryContext) {
    contextBlocks.push(`可用記憶：\n${memoryContext}`);
  }

  const content = contextBlocks.length > 0
    ? `${contextBlocks.join("\n\n")}\n\n使用者這次說：\n${userText}`
    : userText;

  const recentHistory = conversationHistory
    .filter((item) => item && typeof item.content === "string")
    .map((item) => ({
      role: item.role === "assistant" ? "assistant" : "user",
      content: item.content
    }));

  return [
    ...recentHistory,
    {
      role: "user",
      content
    }
  ];
}

export function fallbackReply() {
  return "我剛剛有點斷線。\n你再說一次，我在。";
}
