# n8n-nodes-balticfirms

An [n8n](https://n8n.io/) community node for [Baltic Firms](https://www.balticfirms.eu/en/developers): search and read company data from the official business registers of Lithuania, Latvia and Estonia in your n8n workflows.

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) · [Compatibility](#compatibility) · [Usage](#usage) · [Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation and install the package `n8n-nodes-balticfirms`.

## Operations

**Company**

- **Get Many** — find companies by name, registration code or VAT code in one country or all three. Optional filters: status, legal form, place, NACE code, number of employees, revenue, foundation date, VAT code, website, sort order. **Limit** returns up to 50 companies, **Return All** walks the whole list: every 50 companies use one API request of your plan, so set filters first. Each company becomes one n8n item.
- **Get** — read one company by country (`lt`, `lv`, `ee`) and registration code.

**Simplify** (on by default) returns 10 fields: `id` (registration code), `name`, `country`, `status`, `address`, `vat_code`, `industry`, `employees`, `revenue`, `url`. Turn it off for the full record with financials, contacts and register details. When an AI agent uses the node as a tool, **Output** offers Simplified, Raw or Selected Fields.

Both operations call the [Baltic Firms REST API v1](https://www.balticfirms.eu/en/developers): `GET /api/v1/companies` and `GET /api/v1/companies/{country}/{code}`.

## Credentials

You need a Baltic Firms account; a free one is enough.

1. Get a free API key at [balticfirms.eu/my/api](https://www.balticfirms.eu/my/api).
2. In n8n, create a **Baltic Firms API** credential and paste the key.

The key is sent in the `X-API-Key` header. The credential test calls `GET /api/v1/auth/usage`. A wrong or disabled key gives a 403 error, a used-up monthly limit gives a 429 error. Limits depend on your plan; see the [developer page](https://www.balticfirms.eu/en/developers).

## Compatibility

Needs n8n 2.46.1 or later. Version 0.1.3 was tested on n8n 3.7.5.

## Usage

- **Enrich leads:** take a VAT or registration code from a form or CRM row, run **Company → Get**, and write the name, status, address and industry back.
- **Build lists:** run **Company → Get Many** with country, NACE code and place filters to get a list of active companies.
- The node can also be used as a tool by n8n AI agents.

### Example workflow

This workflow lists the 10 largest active IT companies in Vilnius. Copy the JSON, paste it onto the n8n canvas and choose your credential in the **Baltic Firms** node.

```json
{
  "nodes": [
    {
      "parameters": {},
      "type": "n8n-nodes-base.manualTrigger",
      "typeVersion": 1,
      "position": [0, 0],
      "id": "0b1f6d0e-6c0f-4d53-9a55-1f1f6a0c0001",
      "name": "When clicking 'Execute workflow'"
    },
    {
      "parameters": {
        "operation": "search",
        "country": "lt",
        "limit": 10,
        "filters": {
          "nace": "62",
          "place": "Vilnius",
          "sort": "employees_desc",
          "status": "active"
        }
      },
      "type": "n8n-nodes-balticfirms.balticFirms",
      "typeVersion": 1.1,
      "position": [220, 0],
      "id": "0b1f6d0e-6c0f-4d53-9a55-1f1f6a0c0002",
      "name": "Baltic Firms"
    }
  ],
  "connections": {
    "When clicking 'Execute workflow'": {
      "main": [[{ "node": "Baltic Firms", "type": "main", "index": 0 }]]
    }
  }
}
```

The data is shown as the registers publish it, with the source; see the [developer documentation](https://www.balticfirms.eu/en/developers) for the full response format.

## Resources

- [Baltic Firms developer page and API reference](https://www.balticfirms.eu/en/developers)
- [OpenAPI description](https://www.balticfirms.eu/api/v1/openapi.json)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)

## Version history

See [CHANGELOG.md](https://github.com/vjvasiljev/n8n-nodes-balticfirms/blob/main/CHANGELOG.md).
