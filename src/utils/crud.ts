import axios from 'axios';
import type { CrudType, ExtraParams} from '../schema/crud';

export async function crudOperation(
    url: string | undefined,
    type: CrudType,
    s_name: string | undefined,
    data: Record<string, any> | Record<string, any>[] | null,
    extraParams: ExtraParams = {},
    shouldRetry: boolean = true,
    maxRetries: number = 5,
    retryDelay: number = 1000
): Promise<Record<string, any>[] | Record<string, any> | string | boolean> {
    if (!url || !s_name) return false;


    const requestData = { type, s_name };
    switch (type) {
        case 'create':
            shouldRetry = false;
            Object.assign(requestData, { data });
            break;
        case 'read':
            Object.assign(requestData, { filters: extraParams.filters });
            break;
        case 'update':
            Object.assign(requestData, {
                data,
                id: extraParams.id,
                col_name: extraParams.col_name,
            });
            break;
        case 'batchUpdate':
            Object.assign(requestData, {
                data,
                id: extraParams.id,
                cols: extraParams.col_name,
            });
            break;
        default:
            return false;
    }


    const attempts = shouldRetry ? maxRetries : 1;
    for (let attempt = 1; attempt <= attempts; attempt++) {
        try {
            const response = await axios.post(url, requestData, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (response.status === 200 || response.status === 201) {
                return response.data.response_data;
            }
            throw new Error(`HTTP ${response.status}`);
        } catch (error) {
            let retryable = false;
            if (axios.isAxiosError(error)) {
                const st = error.response?.status;
                retryable = !error.response || (st !== undefined && st >= 500 && st < 600);
            }
            if (retryable && attempt < attempts) {
                await new Promise((r) => setTimeout(r, retryDelay));
                continue;
            }
            console.error('crudOperation failed:', error);
        }
    }
    return false;
}
