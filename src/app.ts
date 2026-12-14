
import { config, credsSheet, curdSheet, instrSheet } from "./config";

export async function initialize() {
    try {
        console.log("[LOG] Bot initialization started...");
        const accessTokenSheetData = await credsSheet.read();
        loadAccToken(accessTokenSheetData, "kite");
        // Do for the second sheet
        // const otherAccTokenSheetData = await otherAccsCredSheet.read();
        // console.log(otherAccTokenSheetData);

        const configSheetData = await curdSheet.read();
        const indexData = loadIndexData(configSheetData);

        const instrSheetData = await instrSheet.read();
        const instrData = loadInstrData(instrSheetData);
        // console.log("Credentials:", config.accCreds);
    } catch (error) {
        console.error("[ERROR] Initialization failed:", error);
        throw error;
    }
}

function loadAccToken(data: TokenSheet[], brokerName: string): void {
    config.accCreds[brokerName] = {};
    data.forEach((element) => {
        config.accCreds[brokerName][element.ACCOUNT] = {
            account: element.ACCOUNT,
            active: element.ACTIVE,
            apiKey: element["API KEY"],
            accessToken: element["ACCESS TOKEN"]
        };
    });
}

function loadIndexData(data: IndexDataSheetResponse[]): Index {

    const result: Index = {
        indexDataObj: {},
        instrumentsStateObj: {},
        instrumentsPricesObj: {},
        indexInstruments: new Set()
    };

    data.forEach((row) => {

        const instrumentToken = row.instrumentToken;

        const prices: InstrumentPrices = {
            best_bid: 0,
            best_offer: 0,
            ltp: 0,
            last_updated: new Date()
        };

        const indexData: IndexData = {
            active: Boolean(row.active),
            lotSize: Number(row.lotSize),
            tradingSymbol: row.tradingSymbol,
            stockCode: row.stock_code,
            instrumentToken,
            hasWeekly: Boolean(row.hasWeekly),
            prices
        };

        result.indexDataObj[row.index] = indexData;

        result.instrumentsStateObj[instrumentToken] = {
            tradingsymbol: row.tradingSymbol
        };

        result.indexInstruments.add(instrumentToken);

        result.instrumentsPricesObj[instrumentToken] = {
            prices
        };
    });

    config.indexDataObj = result.indexDataObj;
    config.instrumentsStateObj = result.instrumentsStateObj;
    config.instrumentsPricesObj = result.instrumentsPricesObj;
    config.indexInstruments = result.indexInstruments;

    return result;
}

function loadInstrData(data: InstrumentDataResponse[]): Instrument {
    try {
		data.forEach((row) => {
            const instrToken = row["instrument_token"]
            config.instrumentsStateObj[instrToken]={
                
            }
        })
	}
	catch (error) {
		console.log("Error occurred while storing instruments data: ", error.stack);
	}
}

initialize();
