interface BrokerTokens {
    active?: boolean;
    apiKey: string;
    accessToken: string;
    account: string;
}

interface AccountTokens {
    [broker:string] :Record<string, BrokerTokens>;
}

interface TokenSheet {
    id: number;
    ACCOUNT: string;
    "API KEY": string;
    "ACCESS TOKEN": string;
    ACTIVE: boolean;
    created_at: string;
}