# Deploy 阿暮 LINE Bot 到 Render

這份文件把目前本機 + temporary tunnel 的測試狀態，轉成 Render 上的 24 小時固定網址部署。

## 為什麼用 Render

Render 可以從 GitHub repo 建立 Node web service，提供固定 HTTPS 網址。Render 官方文件要求 web service 綁定 `PORT` 環境變數；目前 `bot/src/index.js` 已使用 `process.env.PORT || 3000`，符合需求。

## 已準備好的檔案

- `render.yaml`: Render Blueprint。
- `bot/package.json`: Node 服務設定。
- `bot/src/index.js`: webhook server。
- `bot/.env.example`: 需要在 Render 後台填入的環境變數。

## 部署步驟

1. 把 repo 推到 GitHub。
2. 登入 Render。
3. 選擇 New > Blueprint。
4. 連接這個 GitHub repo。
5. Render 會讀取 repo root 的 `render.yaml`。
6. 在 Render 後台填入 secret env vars：
   - `LINE_CHANNEL_ACCESS_TOKEN`
   - `LINE_CHANNEL_SECRET`
   - `OPENAI_API_KEY`
7. 確認 `OPENAI_MODEL` 是 `gpt-4.1-mini`。
8. 部署完成後，Render 會提供固定網址，例如：

```text
https://lin-muyu-line-bot.onrender.com
```

9. 到 LINE Developers Console，把 webhook URL 改成：

```text
https://你的-render-url.onrender.com/webhook
```

10. 按 Verify，確認回 200。

## Render Service Settings

如果不用 Blueprint，手動建立 Web Service 時設定：

- Runtime: Node
- Root Directory: `bot`
- Build Command: 留空
- Start Command: `node src/index.js`
- Health Check Path: `/`
- Environment Variables:
  - `LINE_CHANNEL_ACCESS_TOKEN`
  - `LINE_CHANNEL_SECRET`
  - `OPENAI_API_KEY`
  - `OPENAI_MODEL=gpt-4.1-mini`

## 注意事項

- 不要把 `bot/.env` commit 到 GitHub。
- Render 後台的 env vars 才是正式環境設定。
- 部署後 LINE webhook 只需要設定一次，不再需要 Cloudflare quick tunnel。
- 若 Render free instance 休眠，第一次訊息可能需要較久才回。正式長期使用可升級付費方案或改用 VPS。

## GitHub 連接

如果 repo 還沒有 GitHub remote，先看：

```text
docs/github-render-connect-plan.md
```

使用者建立空 GitHub repo 後，可以用：

```powershell
.\scripts\connect-github-repo.ps1 -RepoUrl "https://github.com/Royal08301337/lin-muyu-line-bot.git"
```
