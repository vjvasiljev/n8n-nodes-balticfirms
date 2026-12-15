import type { INodeProperties } from 'n8n-workflow';
import { companyGetDescription } from './get';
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
				description: 'Get one company by country and registration code',
				routing: {
					request: {
						method: 'GET',
						url: '=/companies/{{ toPathSegment($parameter.country) }}/{{ toPathSegment($parameter.code) }}',
					},
				},
			},
			{
				name: 'Search',
				value: 'search',
				action: 'Search companies',
				description: 'Search companies by name, registration code or VAT code, with filters',
				routing: {
					request: {
						method: 'GET',
						url: '/companies',
					},
					output: {
						postReceive: [
							{
								type: 'rootProperty',
								properties: {
									property: 'data',
								},
							},
						],
					},
				},
			},
		],
		default: 'search',
	},
	...companyGetDescription,
	...companySearchDescription,
];
