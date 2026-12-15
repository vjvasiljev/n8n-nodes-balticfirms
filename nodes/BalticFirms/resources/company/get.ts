import type { INodeProperties } from 'n8n-workflow';

const showOnlyForCompanyGet = {
	operation: ['get'],
	resource: ['company'],
};

export const companyGetDescription: INodeProperties[] = [
	{
		displayName: 'Country',
		name: 'country',
		type: 'options',
		required: true,
		displayOptions: { show: showOnlyForCompanyGet },
		options: [
			{ name: 'Estonia', value: 'ee' },
			{ name: 'Latvia', value: 'lv' },
			{ name: 'Lithuania', value: 'lt' },
		],
		default: 'lt',
		description: 'Country of the business register',
	},
	{
		displayName: 'Registration Code',
		name: 'code',
		type: 'string',
		required: true,
		displayOptions: { show: showOnlyForCompanyGet },
		default: '',
		placeholder: 'e.g. 10234957',
		description: 'Company registration code in that country',
	},
];
