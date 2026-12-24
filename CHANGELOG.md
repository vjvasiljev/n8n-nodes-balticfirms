# Changelog

## 0.1.3

- **Simplify** on both operations: at most 10 flat fields per company. AI agents get **Output** instead: Simplified, Raw or Selected Fields.
- **Return All** in Company Get Many.
- "Search" is now called "Get Many", as in other n8n nodes. Saved workflows keep working.
- Node version 1.1. Nodes already placed in workflows stay on version 1 and return the same data as before.
- MIT license file, an example workflow in the README, no build cache in the package.

## 0.1.2

- Published from GitHub Actions with npm Trusted Publishing. No change to the node itself.

## 0.1.1

- Packaging only: public access and an updated lock file.

## 0.1.0

- Company Search and Company Get operations.
- Baltic Firms API credential (API key in the `X-API-Key` header).
