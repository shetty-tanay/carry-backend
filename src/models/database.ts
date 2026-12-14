
import axios from "axios";
import type { CrudData, CrudResult, CrudType, ExtraParams } from "../schema/crud";
import { config } from "dotenv";

export class Database {
    private readonly url: string;
    private readonly sheetName: string;

    constructor(url: string, sheetName: string) {
        if (!url?.trim()) {
            throw new Error("Database URL is required");
        }

        if (!sheetName?.trim()) {
            throw new Error("Sheet name is required");
        }

        this.url = url;
        this.sheetName = sheetName;
    }

    private async execute(
        type: CrudType,
        data: CrudData = null,
        extraParams: ExtraParams = {},
        shouldRetry = true,
        maxRetries = 5,
        retryDelay = 1000
    ){

        const requestData = {type, s_name: this.sheetName, filters : [{ filterType: "simple" }]};

        switch (type) {
            case "create":
                Object.assign(requestData, { data });
                shouldRetry = false;
                break;

            case "read":
                Object.assign(requestData);
                break;

            case "update":
                Object.assign(requestData, {
                    data,
                    id: extraParams.id,
                    col_name: extraParams.col_name
                });
                break;

            case "batchUpdate":
                Object.assign(requestData, {
                    data,
                    id: extraParams.id,
                    cols: extraParams.col_name
                });
                break;

            default:
                return false;
        }

        const attempts = shouldRetry ? maxRetries : 1;

        for (let attempt = 1; attempt <= attempts; attempt++) {
            try {
                const response = await axios.post(this.url, requestData, {
                    headers: {
                        "Content-Type": "application/json"
                    }
                });
                return response.data.response_data;

            } catch (error) {
                let retryable = false;

                if (axios.isAxiosError(error)) {
                    const status = error.response?.status;

                    retryable =
                        !error.response ||
                        (status !== undefined && status >= 500 && status < 600);
                }

                if (retryable && attempt < attempts) {
                    await new Promise(resolve =>
                        setTimeout(resolve, retryDelay)
                    );
                    continue;
                }

                console.error(`[ERROR] ${type} operation failed:`, error);
                return false;
            }
        }

        return false;
    }

    public async read() {
        return this.execute("read", null);
    }

    public async create(data: CrudData) {
        return this.execute("create", data);
    }

    public async update(
        data: CrudData,
        extraParams: ExtraParams
    ) {
        return this.execute("update", data, extraParams);
    }

    public async batchUpdate(
        data: CrudData,
        extraParams: ExtraParams
    ) {
        return this.execute("batchUpdate", data, extraParams);
    }
}
