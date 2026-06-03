# Personal LLM Wiki

這是一個以 Karpathy「LLM Wiki」模式建立的個人知識庫骨架。

核心原則：

- `raw/` 是原始資料層：保存來源，不修改。
- `wiki/` 是知識層：由 LLM 維護的 Markdown wiki。
- `AGENTS.md` 是操作契約：規定 LLM 如何攝取、查詢、整理與稽核知識庫。
- `wiki/index.md` 是內容索引：先讀它，再進入相關頁面。
- `wiki/log.md` 是時間線：記錄每次 ingest、query、lint、update。

## 使用方式

1. 把新來源放到 `raw/inbox/`。
2. 對 Codex 說：「請 ingest `raw/inbox/檔名`」。
3. Codex 會讀來源、建立或更新 wiki 頁面、補 cross-links、更新 `wiki/index.md`，並在 `wiki/log.md` 追加紀錄。
4. 查詢時，直接問問題。重要的回答可以要求「歸檔成 wiki 頁」。
5. 定期說：「請 lint 我的知識庫」，檢查矛盾、孤兒頁、缺少來源與可合併概念。

## Website

目前知識庫網站入口：

```text
site/index.html
```

內容包含阿暮 LINE bot 的目前狀態、角色摘要與行程計畫表。

## Deploy

Render 部署設定已放在 repo root：

```text
render.yaml
```

部署說明：

```text
docs/deploy-render.md
```

GitHub + Render 連接方案：

```text
docs/github-render-connect-plan.md
```

## 目錄

```text
raw/
  inbox/       新來源暫存區
  assets/      來源附件與圖片
wiki/
  sources/     單一來源摘要
  concepts/    概念頁
  entities/    人物、組織、工具、專案等實體頁
  questions/   重要問題與答案
  syntheses/   跨來源綜合分析
  templates/   頁面模板
  index.md     內容索引
  log.md       操作日誌
  overview.md  知識庫總覽
```
