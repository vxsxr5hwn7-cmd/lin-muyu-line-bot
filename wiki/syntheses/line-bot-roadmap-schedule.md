---
type: synthesis
status: active
created: 2026-06-04
updated: 2026-06-04
tags: [line-bot, roadmap, schedule]
sources: [2026-05-29-lin-muyu-persona]
---

# 阿暮 LINE Bot 行程計畫表

## Current State

截至 2026-06-04，阿暮 LINE bot 已完成：

- [[../entities/lin-muyu|林暮雨]] 人格設定與角色視覺。
- LINE-ready 頭像與靜態預覽頁。
- 零外部依賴 webhook server。
- LINE webhook 本機 + temporary tunnel 測通。
- OpenAI API 額度驗證通過。
- JSON 記憶 schema v1。
- 時間觀念 schema 與 prompt 規則。

目前主要限制：

- Cloudflare quick tunnel 是暫時網址，不適合長期上線。
- 記憶 JSON 尚未接入 webhook runtime。
- 尚未有部署平台、監控、錯誤告警與備份策略。

## Schedule

| 階段 | 建議日期 | 目標 | 工作項目 | 產出 | 驗收標準 |
|---|---:|---|---|---|---|
| 1. 穩定部署決策 | 2026-06-04 | 選定 24 小時在線方案 | 比較 Render、Railway、Fly.io、VPS、Cloudflare Tunnel 固定域名 | 部署方案決策 | 選出一個低維護、成本可接受的方案 |
| 2. 部署準備 | 2026-06-05 | 讓 repo 可部署 | 整理啟動指令、環境變數、health check、`.gitignore`、README | 可部署專案 | 本機 `node src/index.js` 可跑，`/` 回 200 |
| 3. 雲端部署 | 2026-06-06 | bot 24 小時在線 | 建立服務、填環境變數、取得固定 HTTPS webhook URL | 正式 webhook URL | LINE Console webhook verify 成功 |
| 4. 上線測試 | 2026-06-07 | 確認真實對話穩定 | 測試文字訊息、非文字事件、OpenAI fallback、LINE reply error | 測試紀錄 | 連續 10 則測試訊息正常回覆 |
| 5. 記憶 v1 接入 | 2026-06-08 至 2026-06-09 | 使用 JSON 記住基本偏好 | 以 LINE user ID 讀寫 `memory.seed.json` 結構，加入 memory context | 本地記憶 runtime | 可保存偏好、邊界與重要事件 |
| 6. 時間感接入 | 2026-06-10 | 讓阿暮知道現在與上次互動 | 產生 Asia/Taipei time context，記錄 lastInteractionAt，正規化相對時間 | time context builder | 能自然回應「這麼晚了」「明天」等語境 |
| 7. 語氣微調 | 2026-06-11 至 2026-06-12 | 讓阿暮更像設定 | 收集對話樣本，調整 prompt、fallback 與安全邊界回覆 | persona v1.1 | 回覆短、靜、自然，不像客服 |
| 8. 監控與備份 | 2026-06-13 | 降低斷線風險 | 加入錯誤 log、部署平台 restart policy、記憶備份 | 運維檢查表 | 出錯能查、服務會自動重啟 |
| 9. 小規模試用 | 2026-06-14 至 2026-06-20 | 觀察真實使用 | 每天少量對話，紀錄不自然處、漏記憶、過度回答 | 試用回饋清單 | 彙整至少 10 個調整點 |
| 10. 功能凍結回顧 | 2026-06-21 | 決定下一版功能 | 評估是否加入圖片、語音、每日問候、長期資料庫 | v2 backlog | 只保留真正需要的功能 |

## Priority

建議優先順序：

1. 固定部署。
2. 真實 LINE 對話穩定性。
3. 記憶 v1。
4. 時間感。
5. 語氣微調。
6. 監控與備份。

## Risks

- Temporary tunnel 斷線會讓 LINE webhook 失效。
- 若模型成本未控管，長期聊天可能累積費用。
- 記憶功能若保存過多敏感資料，會造成隱私風險。
- 語氣若太像角色扮演，可能壓過實用陪伴性。

## Next Concrete Step

先選部署方案。若目標是最快穩定上線，建議優先評估 Render 或 Railway；若目標是完全掌控與低成本，則評估 VPS。

目前已先採用 Render 作為方案 A，並建立 `render.yaml` 與 `docs/deploy-render.md`。下一步是把 repo 推到 GitHub，然後在 Render 以 Blueprint 建立服務。
