import type { INodeProperties } from 'n8n-workflow';
import { companyGetDescription } from './get';
import { companyItems, companyOutputDescription } from './output';
import { companySearchDescription } from './search';

const showOnlyForCompany = {
	resource: ['company'],
};

export const companyDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForCompany,
		},
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get a company',
				description: 'Retrieve a company by country and registration code',
				routing: {
					request: {
						method: 'GET',
						url: '=/companies/{{ toPathSegment($parameter.country) }}/{{ toPathSegment($parameter.code) }}',
					},
					output: { postReceive: [companyItems] },
				},
			},
			{
				name: 'Get Many',
				value: 'search', // kept from 0.1.0, saved workflows use it
				action: 'Get many companies',
				description:
					'Retrieve a list of companies: search by name, registration code or VAT code, with filters',
				routing: {
					request: {
						method: 'GET',
						url: '/companies',
					},
					output: { postReceive: [companyItems] },
				},
			},
		],
		default: 'search',
	},
	...companyGetDescription,
	...companySearchDescription,
	...companyOutputDescription,
];
