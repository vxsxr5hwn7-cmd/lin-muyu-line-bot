---
type: synthesis
status: active
created: 2026-05-29
updated: 2026-05-29
tags: [knowledge-management, workflow]
sources: [karpathy-llm-wiki-gist]
---

# Knowledge Base Operating Model

本知識庫採用三層架構：`raw/` 保存原始來源，`wiki/` 保存 LLM 維護的結構化知識，`AGENTS.md` 保存操作規範。

## Directory Responsibilities

- `raw/inbox/`: 尚未處理的新來源。
- `raw/assets/`: 圖片、附件、下載資產。
- `wiki/sources/`: 單一來源摘要與可引用主張。
- `wiki/concepts/`: 可跨來源重用的概念。
- `wiki/entities/`: 人物、公司、工具、專案等實體。
- `wiki/questions/`: 使用者問過且值得保存的問題。
- `wiki/syntheses/`: 跨來源分析、比較、模型與總結。

## Default Maintenance Loop

1. Ingest: 來源進入 `raw/inbox/` 後，建立來源頁並更新相關 wiki 頁。
2. Query: 從 index 找頁面，回答問題，必要時把答案歸檔。
3. Lint: 定期找重複概念、孤兒頁、缺來源主張、矛盾與缺失連結。

## Human Role

使用者負責選來源、設定方向、追問、確認高風險重構。

## LLM Role

LLM 負責摘要、交叉連結、更新索引、追加日誌、標記矛盾、整理頁面。

