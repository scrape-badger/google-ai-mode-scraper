#!/usr/bin/env bash
# Get the AI Overview for a search with the ScrapeBadger Google AI Mode Scraper API.
# Google doesn't show an AI Overview for every query; when it doesn't, the endpoint
# answers 404 and the call isn't billed.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/ai-overview.sh

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/google/ai-overview" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'q=how does noise cancelling work' \
  --data-urlencode 'gl=us' \
  --data-urlencode 'hl=en'
