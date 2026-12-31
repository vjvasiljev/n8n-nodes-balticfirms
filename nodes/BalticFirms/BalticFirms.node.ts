import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { companyDescription } from './resources/company';

export class BalticFirms implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Baltic Firms',
		name: 'balticFirms',
		icon: {
			light: 'file:../../icons/balticfirms.svg',
			dark: 'file:../../icons/balticfirms.dark.svg',
		},
		group: ['input'],
		version: [1, 1.1],
		defaultVersion: 1.1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Search and read company data from the business registers of Lithuania, Latvia and Estonia',
		defaults: {
			name: 'Baltic Firms',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'balticFirmsApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://www.balticfirms.eu/api/v1',
			headers: {
				Accept: 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Company',
						value: 'company',
					},
				],
				default: 'company',
			},
			...companyDescription,
		],
	};
}
