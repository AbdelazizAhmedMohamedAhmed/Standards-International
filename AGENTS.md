## Project rules

- Division portfolios live in src/lib/division-content.ts. Journeys, industries and FAQs live in src/lib/site-content.ts. Keep browser and public discovery representations aligned with those sources.
- FAQ answers use the shared FaqAnswers component on the FAQ and How We Work pages to keep behavior consistent.
- Real media credits live in mediaCredits (src/lib/site-content.ts), shown on /credits; update it whenever a photo or video changes, since several licenses require attribution.
- SITE_URL in src/lib/site-content.ts is the single origin for canonical, og:url, sitemap and JSON-LD; change it there when the official domain is confirmed.
- Division service detail routes use entries marked detail in the division portfolio. Keep legacy service destinations in src/lib/service-paths.ts.
