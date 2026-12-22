import { writeFile } from "node:fs/promises";
import { validateLlmsTxt } from "../../validator/dist/validator.js";

const TARGETS = [
  "https://llmstxt.org/llms.txt",
  "https://docs.anthropic.com/llms.txt",
  "https://platform.openai.com/llms.txt",
  "https://developers.cloudflare.com/llms.txt",
  "https://docs.stripe.com/llms.txt",
  "https://nextjs.org/docs/llms.txt",
  "https://vercel.com/llms.txt",
  "https://supabase.com/llms.txt",
  "https://docs.cursor.com/llms.txt",
  "https://mintlify.com/docs/llms.txt",
  "https://www.gitbook.com/llms.txt",
  "https://fastht.ml/llms.txt",
  "https://docs.pydantic.dev/latest/llms.txt",
  "https://huggingface.co/llms.txt",
  "https://docs.github.com/llms.txt",
  "https://www.typescriptlang.org/llms.txt",
  "https://astro.build/llms.txt",
  "https://modelcontextprotocol.io/llms.txt",
  "https://svelte.dev/llms.txt",
  "https://bun.sh/llms.txt",
];

async function auditOne(url) {
  const started = Date.now();
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(10000),
      headers: {
        Accept: "text/markdown, text/plain;q=0.9, */*;q=0.1",
        "User-Agent": "llms-txt-wg-audit/0.1 (+https://github.com/llms-txt-wg/reports)",
      },
    });
    const text = await res.text();
    const contentType = res.headers.get("content-type");
    const hasCachingHeader = Boolean(
      res.headers.get("etag") || res.headers.get("last-modified") || res.headers.get("cache-control"),
    );
    const linkHeader = res.headers.get("link") ?? "";
    const hasLinkHeader = /rel=["']?(?:describedby|alternate)["']?/i.test(linkHeader);
    const byteLength = Buffer.byteLength(text, "utf8");

    const v = validateLlmsTxt(text, {
      sourceUrl: res.url || url,
      httpStatus: res.status,
      contentType,
      hasCachingHeader,
      hasLinkHeader,
      byteLength,
    });

    return {
      url,
      finalUrl: res.url,
      status: res.status,
      contentType: contentType ?? null,
      byteLength,
      hasCachingHeader,
      hasBaseUrl: Boolean(v.parsed.baseUrl),
      hasLastUpdated: Boolean(v.parsed.lastUpdated),
      hasSummary: Boolean(v.parsed.summary),
      sections: v.parsed.sections.length,
      entries: v.parsed.entries.length,
      hasOptionalSection: v.parsed.sections.some((s) => s.toLowerCase() === "optional"),
      valid: v.valid,
      level: v.level,
      diagnostics: v.diagnostics.map((d) => ({ code: d.code, severity: d.severity, level: d.level })),
      elapsedMs: Date.now() - started,
    };
  } catch (err) {
    return {
      url,
      error: err instanceof Error ? err.message : String(err),
      elapsedMs: Date.now() - started,
    };
  }
}

const results = await Promise.all(TARGETS.map(auditOne));
const payload = {
  auditedAt: new Date().toISOString(),
  validator: "@llms-txt-wg/validator@0.1.1",
  count: results.length,
  results,
};

await writeFile(new URL("./data.json", import.meta.url), JSON.stringify(payload, null, 2) + "\n");
console.log(JSON.stringify(results.map((r) => ({
  url: r.url,
  status: r.status ?? r.error,
  ct: r.contentType,
  bytes: r.byteLength,
  level: r.level,
  sections: r.sections,
  entries: r.entries,
  codes: r.diagnostics?.map((d) => d.code) ?? [],
})), null, 2));
