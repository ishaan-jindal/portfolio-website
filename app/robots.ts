import type { MetadataRoute } from "next";

// Explicitly allow the answer-engine crawlers we want cited in LLM results.
// The wildcard already allows them; naming them documents intent and
// survives a future tightening of the wildcard rule.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/admin" },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: "https://ishaanjindal.tech/sitemap.xml",
  };
}
