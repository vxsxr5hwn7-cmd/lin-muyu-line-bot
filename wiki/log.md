---
type: log
status: active
created: 2026-05-29
updated: 2026-05-29
tags: [meta]
sources: []
---

# Log

## [2026-05-29] schema | Initial personal LLM wiki scaffold

建立知識庫骨架：`raw/` 原始來源層、`wiki/` Markdown wiki 層、`AGENTS.md` 操作契約、內容索引與日誌。

## [2026-05-29] ingest | 林暮雨 Persona

攝取使用者提供的 LINE 陪聊 bot 人格設定，建立來源頁、角色實體頁與陪伴型 bot persona 概念頁，並更新 index。

## [2026-05-29] update | 林暮雨 Avatar

加入使用者提供的阿暮頭像，保存 canonical source asset 與 bot project copy，並更新角色頁、來源頁與 index。

## [2026-05-29] update | LINE Avatar Crop

從 canonical avatar 產出 1024x1024 方形 LINE 頭像與圓形裁切預覽，保存於 `raw/assets/lin-muyu/` 與 `bot/assets/`。

## [2026-05-29] update | Bot Preview Page

建立 `bot/preview/index.html` 靜態預覽頁，用於檢查阿暮角色卡、頭像、LINE 對話氣質與安全邊界文案。

## [2026-05-29] schema | Memory JSON v1

建立 `bot/data/memory.seed.json` 與 `bot/data/memory.example.json`，定義阿暮陪伴型 bot 的長期記憶、偏好、事件、情緒線索、互動邊界與刪除規則。

## [2026-05-29] update | Time Awareness Memory

將時間觀念加入阿暮 prompt 與記憶 JSON schema，包含台北時區、上次互動、重要日期、週期性時間模式、相對時間正規化與禁止假裝知道未提供即時資訊。

## [2026-05-29] update | Dependency-free Webhook

將 LINE bot 後端改成零外部依賴版本，使用 Node 內建 HTTP、HMAC 與 fetch 處理 LINE webhook 驗簽、LINE reply API 與 OpenAI Responses API。

## [2026-06-04] synthesis | 阿暮 LINE Bot 行程計畫表

根據目前知識庫與已完成工作，建立阿暮 LINE bot 從 temporary tunnel 測通到穩定部署、記憶 v1、時間感、語氣微調與監控備份的行程計畫表。

## [2026-06-04] update | Knowledge Base Website

建立 `site/index.html` 與 `site/styles.css`，將目前知識庫重點、阿暮角色摘要、已完成狀態、限制與行程計畫表整理成靜態網站。

## [2026-06-04] update | LINE Auto-reply Troubleshooting

補充 LINE 上線測試排錯：若使用者先收到官方帳號制式「無法服務」訊息再收到阿暮回覆，通常代表 LINE Official Account Manager 的 Auto-reply、Greeting message 或 AI response 仍開啟，應關閉以避免重複回覆。

## [2026-06-04] update | Local Test Scripts

新增本機測試腳本：啟動 bot、啟動 Cloudflare quick tunnel、更新 LINE webhook、檢查本機狀態。補充 quick tunnel 不穩定，正式上線應改用雲端部署或固定 tunnel。

## [2026-06-04] update | Render Deployment Setup

新增 Render Blueprint `render.yaml` 與 `docs/deploy-render.md`，將阿暮 LINE bot 整理成可由 GitHub repo 部署到 Render 的 Node web service。

## [2026-06-04] update | GitHub Render Connect Plan

新增 `docs/github-render-connect-plan.md` 與 `scripts/connect-github-repo.ps1`，定義從本地 repo 連接 GitHub，再由 Render Blueprint 部署的流程。
