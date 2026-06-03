# 林暮雨 LINE Bot

這是一個最小可跑的 LINE 陪聊 bot skeleton。人格核心放在 `src/persona.js`，webhook 與模型呼叫放在 `src/index.js`。

## Setup

```powershell
cd bot
Copy-Item .env.example .env
```

填入 `.env`：

- `LINE_CHANNEL_ACCESS_TOKEN`
- `LINE_CHANNEL_SECRET`
- `OPENAI_API_KEY`
- `OPENAI_MODEL`
- `PORT`

## Run

```powershell
npm start
```

如果本機沒有 `npm`，也可以直接用 Node：

```powershell
node src/index.js
```

目前 bot 不需要外部 npm 套件，LINE webhook 驗簽、LINE reply API、OpenAI Responses API 都用 Node 內建功能處理。

開發時可用 ngrok 或 Cloudflare Tunnel 將本機 `http://localhost:3000/webhook` 暴露給 LINE Developers Console。

## Local LINE Test

本機測試需要兩個視窗都保持開啟：

視窗 1：

```powershell
.\scripts\start-local-bot.ps1
```

視窗 2：

```powershell
.\scripts\start-quick-tunnel.ps1
```

第二個視窗會印出新的 `https://...trycloudflare.com` 網址。複製該網址後更新 LINE webhook：

```powershell
.\scripts\update-line-webhook.ps1 -BaseUrl "https://你的-new-url.trycloudflare.com"
```

檢查本機狀態：

```powershell
.\scripts\check-local-status.ps1
```

注意：Cloudflare quick tunnel 是暫時網址，視窗關閉、電腦休眠或 tunnel 斷線後，LINE webhook 會失效。正式上線應改用雲端部署或固定 tunnel。

## LINE Console

Webhook URL：

```text
https://your-public-domain.example/webhook
```

LINE webhook 會送 HTTP POST 到 bot server。伺服器必須驗證 signature 後再處理事件。

### Disable LINE Auto-replies

如果使用者先收到一段 LINE 官方帳號的制式訊息，例如「目前無法服務」或類似自動回覆，然後才收到阿暮的回覆，通常不是 bot 回了兩次，而是 LINE Official Account Manager 的自動回覆也開著。

在 LINE Official Account Manager 檢查：

- Webhook: On
- Auto-reply messages: Off
- Greeting message: 視需求 Off，避免加好友時多一段制式訊息
- AI response message / response assistant: Off

LINE 官方文件也建議：如果回覆由 Messaging API 處理，應在 LINE Official Account Manager 關閉 Greeting Messages 與 Auto-reply messages。

## Persona

阿暮的語氣規則在 `src/persona.js`。調人格時優先改這個檔案，不要把角色設定散落在 webhook 程式碼裡。

## Avatar

目前的阿暮頭像原圖放在：

```text
assets/lin-muyu-avatar-original.png
```

LINE 可上傳版本：

```text
assets/lin-muyu-avatar-line-1024.png
```

圓形裁切預覽：

```text
assets/lin-muyu-avatar-circle-preview.png
```

LINE 顯示頭像時會裁成圓形。正式頭像已裁成正方形，保留臉部、頭髮輪廓與上半身黑襯衫；背景只留必要的咖啡廳氛圍。

## Preview

靜態預覽頁：

```text
preview/index.html
```

這個頁面用來檢查阿暮的頭像、角色卡、LINE 對話氣質與安全邊界文案，不需要啟動伺服器。

## Memory

記憶系統 v1 的 JSON 草案：

```text
data/memory.seed.json
```

範例資料：

```text
data/memory.example.json
```

目前先用 JSON 定義結構與規則。接 LINE webhook 時，會用 LINE user ID 作為 `users` 裡的 key；部署後可以把同一個結構搬到 SQLite、Postgres 或 Firestore。

記憶 schema 已包含時間觀念：

- 使用者時區，預設 `Asia/Taipei`
- 上次互動時間
- 重要日期與 upcoming events
- 週期性時間模式，例如深夜比較常聊天
- 相對時間轉具體日期的規則
- 禁止假裝知道未提供的天氣、行程或即時狀態
