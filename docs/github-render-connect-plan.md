# GitHub + Render 連接方案

目標：把阿暮 LINE bot 從本機 quick tunnel，改成 GitHub repo + Render 固定網址部署。

## 目前狀態

- GitHub 帳號：`Royal08301337`
- 本地分支：`master`
- 本地 repo 尚未設定 remote。
- GitHub App 目前沒有可存取的 repo。
- `render.yaml` 已建立，可以讓 Render 用 Blueprint 部署。
- `bot/.env` 已被 `.gitignore` 排除，不會被推到 GitHub。

## 需要使用者完成的一次性動作

GitHub connector 不能直接建立新 repo。請在 GitHub 建一個空 repo：

```text
lin-muyu-line-bot
```

建議設定：

- Visibility: Private
- 不要勾選 README
- 不要加入 `.gitignore`
- 不要加入 license

建立後，把 repo URL 給 Codex，例如：

```text
https://github.com/Royal08301337/lin-muyu-line-bot.git
```

## Codex 接手動作

收到 repo URL 後，Codex 會執行：

1. 設定 remote origin。
2. 檢查 `.env` 沒有被追蹤。
3. stage 專案檔案。
4. 建立 initial commit。
5. push 到 GitHub。
6. 協助在 Render 連接 GitHub repo。
7. 在 Render 設定環境變數：
   - `LINE_CHANNEL_ACCESS_TOKEN`
   - `LINE_CHANNEL_SECRET`
   - `OPENAI_API_KEY`
   - `OPENAI_MODEL=gpt-4.1-mini`
8. 部署完成後，把 LINE webhook 改成 Render 固定網址：

```text
https://你的-render-service.onrender.com/webhook
```

## 預期完成狀態

- 不需要開本機 bot。
- 不需要 Cloudflare quick tunnel。
- LINE webhook URL 固定。
- 阿暮可 24 小時在線。

