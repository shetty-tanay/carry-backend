import dotenv from "dotenv";
import { Database } from "./models/database";

dotenv.config();

function validateEnv(env: string | undefined, key: string){
    if (!env || env.trim() === "") {
        throw new Error(`[ERROR] Environment variable is missing or empty for this key: ***${key}***`);
    }
    return env;
}

export const ENV = {
    configURL: validateEnv(process.env.CONFIG_MICROSERVICE_URL, "Config_Url"),
    botTag: validateEnv(process.env.BOT_TAG, "Bot_Tag"),
    crudURL: validateEnv(process.env.CRUD_MICROSERVICE_URL, "Crud_Url"),
    chatWebHook: validateEnv(process.env.BOT_CHAT_WEBHOOK_URL, "Bot_Chat_Web_Hook"),
    orderHandler: validateEnv(process.env.ORDER_HANDLER_WS, "Order_Handler"),
    loggerHandler: validateEnv(process.env.LOGGER_VM_SOCKET_URL, "Logger_Socket_Url"),
}

export const config = {
    accCredsSheetName: "REQUEST TOKEN SHEET",
    otherAccCredsSheetName: "API ACCESS TOKEN",
    holidaySheet: "Holiday List",
    specialDaySheet: "Special trading days",

    isSystemReady: false,
    configDataSheetName: "config",
    futInstrumentDataSheetName: "instruments_list",
    expiryConfigSheetName: "expiry_config",
    brokerForCharges: "JAINAM",
    marginsDataSheetName: "margins_data",
    orderLogsSheetName: "order_logs",
    yieldDataSheetName: "yield_data",
    pnlLogsSheetName: "pnl_logs",
    exitOrderLogsSheetName: "exit_order_logs",

    tradingAccounts: ["TB1700"],
    liquidityCheckThres: 5,
    yieldsRecordingInterval: 60000 * 1,
    yieldsRecorderInterval: undefined,

    chargesMultiplier: 0,
    marginFetchingIntervalDelay: 1000,

    accCreds: {} as AccountTokens,
    indexInstruments: new Set(),
    kiteAccounts: {},
    indexDataObj: {},
    instrumentsDataObj: {},
    instrumentsStateObj: {},
    allActiveInstrumentsObj: {},
    instrumentsPricesObj: {},
    expiryConfigObj: {},
    expiryMarginConfig: {},
    tradeDetails: {},
    todaysYieldData: {},
    orderLogs: {},
    activeOrderTags: new Set(),
    pnlLogs: {},
    wsManager: null,
    ordersTracker: {},
    exitOrdersTracker: {},
    clients: new Set(),
    holidayList: [],
    specialDayList: []
};

export const credsSheet = new Database(ENV.configURL, config.accCredsSheetName);
export const otherAccsCredSheet = new Database(ENV.configURL, config.otherAccCredsSheetName);
export const curdSheet = new Database(ENV.crudURL, config.configDataSheetName);
export const instrSheet = new Database(ENV.crudURL, config.futInstrumentDataSheetName);




