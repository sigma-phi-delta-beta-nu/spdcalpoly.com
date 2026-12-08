import type { APIRoute } from "astro";
import { site } from "../data/site";
import { rush } from "../data/rush";

// 200-response markdown for unknown URLs — AI agents discard 404 bodies,
// so we return 200 + a navigable markdown index instead. Vercel rewrites
// (in vercel.json) point unmatched paths here.
export const GET: APIRoute = () => {
  const body =
    `---\n` +
    `title: "Page not found | ${site.fullName}"\n` +
    `description: "That page doesn't exist on the ${site.chapter} website. The links below go to the main pages."\n` +
    `canonical_url: "${site.url}/404"\n` +
    `last_updated: "${site.lastUpdated}"\n` +
    `---\n\n` +
    `# Page not found\n\n` +
    `That page doesn't exist on the ${site.fullName} site. These are the pages that do:\n\n` +
    `- [Home](${site.url}/): chapter overview. [Markdown](${site.url}/index.md)\n` +
    `- [About](${site.url}/about): principles, history, pledge classes. [Markdown](${site.url}/about.md)\n` +
    `- [Recruitment](${site.url}/recruitment): ${rush.name} (${rush.dateRange}) and eligible majors. [Markdown](${site.url}/recruitment.md)\n` +
    `- [Brothers](${site.url}/brothers): executive board and roster. [Markdown](${site.url}/brothers.md)\n` +
    `- [Contact](${site.url}/contact): officer emails. [Markdown](${site.url}/contact.md)\n\n` +
    `Machine-readable references: [/llms.txt](${site.url}/llms.txt) and [/sitemap.md](${site.url}/sitemap.md).\n`;
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
};
