# llms.txt Ecosystem Audit (December 2026)

**Published by:** llms.txt Working Group (`llms-txt-wg`)  
**Date:** 2026-12-22  
**Tool:** `@llms-txt-wg/validator@0.1.1`  
**Raw Data:** [data.json](data.json) | **Script:** [audit.mjs](audit.mjs)  

## Summary

We audited 20 well-known developer, documentation, and AI platform endpoints for `/llms.txt` (or their documented docs subpath) on 2026-12-22.

- **16 / 20 (80%)** returned HTTP `200 OK` with a non-HTML body.
- **4 / 20 (20%)** returned HTTP `404` (`fastht.ml`, `huggingface.co`, `www.typescriptlang.org`, `astro.build`).
- **0 / 16** live files reached **`extended`** conformance (none emitted `Base URL:`, `Last-Updated:`, or `Link: rel="describedby"` headers on the fetched response).
- **5 / 16 (31%)** reached **`recommended`** conformance with zero warnings: `llmstxt.org`, `developers.cloudflare.com`, `nextjs.org/docs`, `docs.github.com`, and `svelte.dev`.
- **11 / 16 (69%)** reached **`core`** conformance only.

## Key Findings

### 1. `Content-Type` Remains Split Between `text/plain` and `text/markdown`

Among the 16 live `200 OK` responses:

- **`text/plain` (UTF-8):** 13 / 16 (81%)
- **`text/markdown` (UTF-8):** 3 / 16 (19%) — `docs.stripe.com`, `docs.cursor.com`, `docs.github.com`

No live endpoint returned `text/html` with `200 OK`. Consumers should accept both `text/plain` and `text/markdown` and reject `text/html` payloads.

### 2. Missing Entry Descriptions and Summaries Are the Most Common Gaps

Diagnostic frequency across the 16 live files:

| Diagnostic Code | Affected Sites | Notes |
| --- | --- | --- |
| `missing-descriptions` | 10 / 16 | At least one link entry lacked a `: description` note |
| `missing-summary` | 6 / 16 | Missing blockquote summary (`> ...`) after H1 |
| `duplicate-link` | 2 / 16 | `docs.stripe.com` (7 duplicates), `supabase.com` (1 duplicate) |
| `relative-without-base-url` | 2 / 16 | `docs.cursor.com`, `mintlify.com/docs` |
| `h1-not-first` / `multiple-h1` | 2 / 16 | `docs.cursor.com`, `docs.pydantic.dev/latest` |
| `missing-sections` | 1 / 16 | `modelcontextprotocol.io` (51 KB, no `##` headings detected) |
| `missing-caching-header` | 1 / 16 | `docs.stripe.com` |

### 3. Curated Index vs. Sitemap Dump

File sizes varied by more than **250x** across live endpoints:

- **Compact indexes (< 10 KB):** `llmstxt.org` (632 B, 3 entries), `svelte.dev` (2.1 KB, 7 entries), `platform.openai.com` (6.8 KB, 45 entries), `docs.cursor.com` (10.0 KB, 110 entries)
- **Very large indexes (>= 100 KB):** `docs.anthropic.com` (159.8 KB, 923 entries), `docs.stripe.com` (101.1 KB, 485 entries), `supabase.com` (99.5 KB, 966 entries)

Large indexes without descriptions force agents to either fetch blindly or rely solely on URL slugs and link text, erasing much of the token-efficiency benefit of `llms.txt`.

## Full Results

| URL | Status | Content-Type | Bytes | Level | Sections | Entries |
| --- | ---: | --- | ---: | --- | ---: | ---: |
| `https://llmstxt.org/llms.txt` | 200 | `text/plain; charset=utf-8` | 632 | `recommended` | 1 | 3 |
| `https://developers.cloudflare.com/llms.txt` | 200 | `text/plain; charset=utf-8` | 17,051 | `recommended` | 9 | 113 |
| `https://nextjs.org/docs/llms.txt` | 200 | `text/plain;charset=UTF-8` | 54,247 | `recommended` | 7 | 313 |
| `https://docs.github.com/llms.txt` | 200 | `text/markdown; charset=utf-8` | 28,642 | `recommended` | 14 | 117 |
| `https://svelte.dev/llms.txt` | 200 | `text/plain; charset=utf-8` | 2,129 | `recommended` | 4 | 7 |
| `https://docs.anthropic.com/llms.txt` | 200 | `text/plain; charset=utf-8` | 159,751 | `core` | 5 | 923 |
| `https://platform.openai.com/llms.txt` | 200 | `text/plain; charset=utf-8` | 6,785 | `core` | 5 | 45 |
| `https://docs.stripe.com/llms.txt` | 200 | `text/markdown; charset=utf-8` | 101,053 | `core` | 27 | 485 |
| `https://vercel.com/llms.txt` | 200 | `text/plain; charset=utf-8` | 15,689 | `core` | 11 | 85 |
| `https://supabase.com/llms.txt` | 200 | `text/plain; charset=utf-8` | 99,519 | `core` | 4 | 966 |
| `https://docs.cursor.com/llms.txt` | 200 | `text/markdown; charset=utf-8` | 9,997 | `core` | 5 | 110 |
| `https://mintlify.com/docs/llms.txt` | 200 | `text/plain; charset=utf-8` | 26,228 | `core` | 7 | 100 |
| `https://www.gitbook.com/llms.txt` | 200 | `text/plain;charset=utf-8` | 15,105 | `core` | 15 | 100 |
| `https://docs.pydantic.dev/latest/llms.txt` | 200 | `text/plain; charset=utf-8` | 10,826 | `core` | 9 | 91 |
| `https://modelcontextprotocol.io/llms.txt` | 200 | `text/plain; charset=utf-8` | 51,306 | `core` | 0 | 0 |
| `https://bun.sh/llms.txt` | 200 | `text/plain; charset=utf-8` | 33,834 | `core` | 2 | 321 |
| `https://fastht.ml/llms.txt` | 404 | `text/plain; charset=utf-8` | 13 | `none` | 0 | 0 |
| `https://huggingface.co/llms.txt` | 404 | `text/html; charset=utf-8` | 59,501 | `none` | 0 | 0 |
| `https://www.typescriptlang.org/llms.txt` | 404 | `text/html; charset=utf-8` | 9,379 | `none` | 0 | 0 |
| `https://astro.build/llms.txt` | 404 | `(none)` | 0 | `none` | 0 | 0 |

## Methodology Notes

- Each URL was fetched once with `Accept: text/markdown, text/plain;q=0.9, */*;q=0.1` and a 10-second timeout.
- Validation rules correspond to `llms-txt-wg/spec` Working Draft 1.0 as implemented in `@llms-txt-wg/validator@0.1.1`.
- Sites returning `404` at `/llms.txt` may host an index under a different subpath (e.g., `/docs/llms.txt`).
- Re-run this audit with `node audit.mjs` from a checkout alongside `@llms-txt-wg/validator`.
