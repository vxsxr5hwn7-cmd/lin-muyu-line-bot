---
type: concept
status: active
created: 2026-05-29
updated: 2026-05-29
tags: [knowledge-management, llm]
sources: [karpathy-llm-wiki-gist]
---

# LLM Wiki

LLM Wiki 是一種知識庫模式：LLM 不只是查詢原始文件，而是持續維護一個結構化、互相連結、可追溯的 Markdown wiki。

## Core Claim

一般 RAG 在每次查詢時重新從文件片段中組合答案；LLM Wiki 則把整理、連結、矛盾標記與跨來源綜合寫回持久 wiki，讓知識能累積。

## Why It Matters

維護知識庫最耗時的不是閱讀，而是 bookkeeping：補 cross-links、更新舊頁、處理矛盾、合併重複概念。LLM 適合承擔這些機械但重要的維護工作。

## Related

- [[persistent-synthesis]]
- [[source-backed-knowledge]]
- [[../syntheses/knowledge-base-operating-model]]

## Open Questions

- 本知識庫應如何命名不同層級的概念，避免戰術筆記與人生級主題混在同一層？
- 是否需要額外工具做全文搜尋或 embedding search？

