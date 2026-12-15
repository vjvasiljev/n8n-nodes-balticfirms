# n8n-nodes-balticfirms

An [n8n](https://n8n.io/) community node for [Baltic Firms](https://www.balticfirms.eu/en/developers): search and read company data from the official business registers of Lithuania, Latvia and Estonia in your n8n workflows.

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) · [Compatibility](#compatibility) · [Usage](#usage) · [Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation and install the package `n8n-nodes-balticfirms`.

## Operations

**Company**

- **Search** — find companies by name, registration code or VAT code in one country or all three. Optional filters: status, legal form, place, NACE code, number of employees, revenue, foundation date, VAT code, website, sort order. Each company becomes one n8n item.
- **Get** — read one company by country (`lt`, `lv`, `ee`) and registration code.

Both operations call the [Baltic Firms REST API v1](https://www.balticfirms.eu/en/developers): `GET /api/v1/companies` and `GET /api/v1/companies/{country}/{code}`.

## Credentials

1. Get a free API key at [balticfirms.eu/my/api](https://www.balticfirms.eu/my/api).
2. In n8n, create a **Baltic Firms API** credential and paste the key.

The key is sent in the `X-API-Key` header. The credential test calls `GET /api/v1/auth/usage`. Monthly limits depend on your plan; see the [developer page](https://www.balticfirms.eu/en/developers).

## Compatibility

Built with `@n8n/node-cli` 1.5 and tested to build and lint against n8n 2.x. Uses `toPathSegment`, which needs n8n 2.46.1 or later.

## Usage

- **Enrich leads:** take a VAT or registration code from a form or CRM row, run **Company → Get**, and write the name, status, address and industry back.
- **Build lists:** run **Company → Search** with country, NACE code and place filters to get a list of active companies.
- The node can also be used as a tool by n8n AI agents.

The data is shown as the registers publish it, with the source; see the [developer documentation](https://www.balticfirms.eu/en/developers) for the full response format.

## Resources

- [Baltic Firms developer page and API reference](https://www.balticfirms.eu/en/developers)
- [OpenAPI description](https://www.balticfirms.eu/api/v1/openapi.json)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)

## Version history

- 0.1.0 — first version: Company Search and Company Get.
