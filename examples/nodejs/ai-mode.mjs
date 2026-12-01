// Ask Google AI Mode with the ScrapeBadger Google AI Mode Scraper API.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/ai-mode.mjs  (Node.js 18+)
// Docs: https://docs.scrapebadger.com/api-reference/google/google-ai-mode/google-ai-mode-search

const params = new URLSearchParams({
  q: 'what is the best project management software for small teams',
  gl: 'us',
  hl: 'en',
  include_html: 'false',
});

const response = await fetch(`https://scrapebadger.com/v1/google/ai-mode/search?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(180000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));
