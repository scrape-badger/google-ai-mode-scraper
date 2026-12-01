"""Ask Google AI Mode with the ScrapeBadger Google AI Mode Scraper API.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/ai-mode.py
Docs: https://docs.scrapebadger.com/api-reference/google/google-ai-mode/google-ai-mode-search
"""

import json
import os

import requests

API_KEY = os.environ["SCRAPEBADGER_API_KEY"]

response = requests.get(
    "https://scrapebadger.com/v1/google/ai-mode/search",
    headers={"X-API-Key": API_KEY},
    params={
        "q": "what is the best project management software for small teams",
        "gl": "us",
        "hl": "en",
        "include_html": False,
    },
    timeout=180,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))
