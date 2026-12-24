/* Who is served. The registry is for people, search engines, and link previews; its data is open to any program as
 * files. What is refused is copying the pages wholesale: crawlers that feed models or sell links, and tools that
 * read pages as if they were a person. */

/** Crawlers refused by name, here and in robots.txt. */
const CRAWLERS = [
  "GPTBot", "ClaudeBot", "anthropic-ai", "CCBot", "Bytespider", "Amazonbot", "Meta-ExternalAgent", "FacebookBot", "cohere-ai", "Diffbot", "omgili",
  "ImagesiftBot", "TikTokSpider", "PerplexityBot", "YouBot", "Timpibot", "AhrefsBot", "SemrushBot", "MJ12bot", "DotBot", "BLEXBot", "PetalBot", "DataForSeoBot",
  "serpstatbot", "Barkrowler", "SeekportBot",
];
/** Names that only robots.txt knows: they say what a search engine may do with what it already read. */
const PERMISSIONS = ["Google-Extended", "Applebot-Extended"];
/** Programs that name themselves. */
const TOOLS = /curl|wget|python|scrapy|aiohttp|httpx|go-http-client|okhttp|java\/|libwww|perl|ruby|php|guzzle|axios|undici|node|colly|headless|phantom|puppeteer|playwright|selenium|httrack|webcopier/;
const NAMED = new RegExp(CRAWLERS.join("|"), "i");
/** What a browser calls itself, and what sets a declared crawler or a link preview apart from one. */
const BROWSER = /(chrome|firefox|safari|edg)\//i;
const DECLARED = /compatible;|bot|preview|facebookexternalhit|whatsapp|lighthouse/i;

/** Addresses made for programs: the data as files, the feeds, and what crawlers and monitors ask first. */
const OPEN = /^\/(robots\.txt|sitemap\.xml|rss\.xml|salud|site\.webmanifest)$|\.(csv|json|xml)$/;
/** Addresses that search or export: each one costs more than a page. */
const COSTLY = /^\/(en\/)?(sugerencias|suggestions|preguntar|ask)$|\.csv$|^\/datos\/.*\.json$/;

/** Whether an address is for programs too. */
export const isOpen = (path) => OPEN.test(path);

/** Whether a visitor is refused on the pages. */
export function refused(headers) {
  const agent = headers.get("user-agent") ?? "";
  if (agent === "" || NAMED.test(agent)) return true;
  if (DECLARED.test(agent)) return false;
  if (TOOLS.test(agent.toLowerCase())) return true;
  // Every browser says its languages or how the page was reached; a script that borrows a browser's name rarely does.
  return BROWSER.test(agent) && !headers.has("accept-language") && !headers.has("sec-fetch-mode");
}

/** Whether a visitor asks for more than a person reads. The limits leave room for an office or a school behind one address. */
export async function hurried(env, request, path) {
  const key = request.headers.get("cf-connecting-ip") ?? "unknown";
  const limiter = request.method === "POST" ? env.REPORTS : COSTLY.test(path) ? env.SEARCHES : env.PAGES;
  const { success } = await limiter.limit({ key });
  return !success;
}

/** The rules of robots.txt with the crawlers that are refused. */
export const rules = (own) => `${[...CRAWLERS, ...PERMISSIONS].map((name) => `User-agent: ${name}`).join("\n")}\nDisallow: /\n\n${own}`;
