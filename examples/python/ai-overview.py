"""Get the AI Overview for a search with the ScrapeBadger Google AI Mode Scraper API.

Google doesn't show an AI Overview for every query; when it doesn't, the endpoint
answers 404 and the call isn't billed.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/ai-overview.py
"""

import json
import os

import requests

API_KEY = os.environ["SCRAPEBADGER_API_KEY"]

response = requests.get(
    "https://scrapebadger.com/v1/google/ai-overview",
    headers={"X-API-Key": API_KEY},
    params={
        "q": "how does noise cancelling work",
        "gl": "us",
        "hl": "en",
    },
    timeout=120,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))
