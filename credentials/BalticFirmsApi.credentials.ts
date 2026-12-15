import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class BalticFirmsApi implements ICredentialType {
	name = 'balticFirmsApi';

	displayName = 'Baltic Firms API';

	icon: Icon = {
		light: 'file:../icons/balticfirms.svg',
		dark: 'file:../icons/balticfirms.dark.svg',
	};

	documentationUrl = 'https://www.balticfirms.eu/en/developers';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Your Baltic Firms API key. A free key is issued at https://www.balticfirms.eu/my/api.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-API-Key': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://www.balticfirms.eu',
			url: '/api/v1/auth/usage',
			method: 'GET',
		},
	};
}
