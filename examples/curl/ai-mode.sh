#!/usr/bin/env bash
# Ask Google AI Mode with the ScrapeBadger Google AI Mode Scraper API.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/ai-mode.sh
# Docs: https://docs.scrapebadger.com/api-reference/google/google-ai-mode/google-ai-mode-search

curl -sS --max-time 180 -G "https://scrapebadger.com/v1/google/ai-mode/search" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'q=what is the best project management software for small teams' \
  --data-urlencode 'gl=us' \
  --data-urlencode 'hl=en' \
  --data-urlencode 'include_html=false'
