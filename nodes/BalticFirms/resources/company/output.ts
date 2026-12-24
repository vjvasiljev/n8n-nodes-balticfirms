import type {
	IDataObject,
	IExecutePaginationFunctions,
	IExecuteSingleFunctions,
	INodeExecutionData,
	INodeProperties,
	DeclarativeRestApiSettings,
} from 'n8n-workflow';

const PAGE_SIZE = 50;
const MAX_PAGE = 100;

const showForNewVersions = {
	resource: ['company'],
	'@version': [{ _cnd: { gte: 1.1 } }],
};

/** The same company, at most 10 flat fields. */
export function simplifyCompany(company: IDataObject): IDataObject {
	const financials = (company.financials ?? {}) as IDataObject;
	const vatCodes = (company.vat_codes ?? []) as string[];
	return {
		id: company.id,
		name: company.name,
		country: company.country,
		status: company.status,
		address: company.address,
		vat_code: vatCodes[0] ?? null,
		industry: company.industry,
		employees: company.employees,
		revenue: financials.revenue ?? null,
		url: company.url,
	};
}

/** One item per company, in the shape chosen in 'Simplify' (or in 'Output' for AI tools). */
export async function companyItems(
	this: IExecuteSingleFunctions,
	items: INodeExecutionData[],
): Promise<INodeExecutionData[]> {
	const companies = items.flatMap(({ json }) =>
		Array.isArray(json.data) ? (json.data as IDataObject[]) : [json],
	);
	// Version 1 of the node has neither parameter and keeps returning the raw data.
	const simplify = this.getNodeParameter('simplify', false) as boolean;
	const output = this.getNodeParameter('output', simplify ? 'simplified' : 'raw') as string;

	if (output === 'simplified') {
		return companies.map((company) => ({ json: simplifyCompany(company) }));
	}
	if (output === 'selected') {
		const chosen = this.getNodeParameter('outputFields', []) as string[];
		const fields = [...new Set(['id', 'country', ...chosen])];
		return companies.map((company) => ({
			json: Object.fromEntries(fields.map((field) => [field, company[field] ?? null])),
		}));
	}
	return companies.map((json) => ({ json }));
}

/**
 * 'Return All': lists are walked with the cursor of the API. A text search has no cursor, it is
 * read page by page; the API answers a page above the last one with the last one again.
 */
export async function allCompanies(
	this: IExecutePaginationFunctions,
	requestData: DeclarativeRestApiSettings.ResultOptions,
): Promise<INodeExecutionData[]> {
	const qs: IDataObject = { ...requestData.options.qs, limit: PAGE_SIZE };
	const companies: IDataObject[] = [];
	let previousFirst = '';
	requestData.postReceive = []; // whole pages here, the items are made below

	for (let page = 1; ; page++) {
		requestData.options.qs = qs;
		const [response] = await this.makeRoutingRequest(requestData);
		const rows = (response?.json.data ?? []) as IDataObject[];
		const first = rows.length ? `${rows[0].country}/${rows[0].id}` : '';
		if (!rows.length || first === previousFirst) break;
		previousFirst = first;
		companies.push(...rows);

		if (qs.q) {
			if (rows.length < PAGE_SIZE || page >= MAX_PAGE) break;
			qs.page = page + 1;
		} else {
			if (!response.json.next_cursor) break;
			qs.cursor = response.json.next_cursor;
		}
	}
	return await companyItems.call(this, [{ json: { data: companies } }]);
}

export const companyOutputDescription: INodeProperties[] = [
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		displayOptions: { show: showForNewVersions, hide: { '@tool': [true] } },
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
	},
	{
		displayName: 'Output',
		name: 'output',
		type: 'options',
		displayOptions: { show: { ...showForNewVersions, '@tool': [true] } },
		options: [
			{ name: 'Raw', value: 'raw', description: 'All available fields' },
			{ name: 'Selected Fields', value: 'selected', description: 'Only the fields you choose' },
			{ name: 'Simplified', value: 'simplified', description: 'The 10 most useful fields' },
		],
		default: 'simplified',
		description: 'How much data about each company the AI agent receives',
	},
	{
		displayName: 'Fields',
		name: 'outputFields',
		type: 'multiOptions',
		displayOptions: {
			show: { ...showForNewVersions, '@tool': [true], output: ['selected'] },
		},
		options: [
			{ name: 'Address', value: 'address' },
			{ name: 'City', value: 'city' },
			{ name: 'Contacts (Get Only)', value: 'contacts' },
			{ name: 'Employees', value: 'employees' },
			{ name: 'Employees Growth', value: 'employees_growth_pct' },
			{ name: 'Financials', value: 'financials' },
			{ name: 'Founded', value: 'founded' },
			{ name: 'Inactive Date', value: 'inactive_date' },
			{ name: 'Industry', value: 'industry' },
			{ name: 'Legal Form', value: 'legal_form_label' },
			{ name: 'LEI', value: 'lei' },
			{ name: 'NACE Codes', value: 'nace_codes' },
			{ name: 'Name', value: 'name' },
			{ name: 'Postal Code', value: 'postal_code' },
			{ name: 'Previous Name', value: 'previous_name' },
			{ name: 'Region', value: 'region' },
			{ name: 'Revenue Growth', value: 'revenue_growth_pct' },
			{ name: 'Share Capital (Get Only)', value: 'share_capital' },
			{ name: 'Status', value: 'status' },
			{ name: 'URL', value: 'url' },
			{ name: 'VAT Codes', value: 'vat_codes' },
		],
		default: ['name', 'status'],
		description:
			'Fields to return. The registration code (ID) and the country are always included.',
	},
];
