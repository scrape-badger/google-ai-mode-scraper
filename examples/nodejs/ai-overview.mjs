// Get the AI Overview for a search with the ScrapeBadger Google AI Mode Scraper API.
//
// Google doesn't show an AI Overview for every query; when it doesn't, the endpoint
// answers 404 and the call isn't billed.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/ai-overview.mjs  (Node.js 18+)

const params = new URLSearchParams({
  q: 'how does noise cancelling work',
  gl: 'us',
  hl: 'en',
});

const response = await fetch(`https://scrapebadger.com/v1/google/ai-overview?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));
