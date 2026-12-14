interface IndexDataSheetResponse {
    index: string;
    active: string;
    lotSize: string;
    tradingSymbol: string;
    stock_code: string;
    instrumentToken: string;
    hasWeekly: string;
}

interface InstrumentPrices {
    best_bid: number;
    best_offer: number;
    ltp: number;
    last_updated: Date;
}

interface IndexData {
    active: boolean;
    lotSize: number;
    tradingSymbol: string;
    stockCode: string;
    instrumentToken: string;
    hasWeekly: boolean;
    prices: InstrumentPrices;
}

interface Index {
    indexDataObj: Record<string, IndexData>;
    instrumentsStateObj: Record<string, { tradingsymbol: string }>;
    instrumentsPricesObj: Record<string, { prices: InstrumentPrices }>;
    indexInstruments: Set<string>;
}


interface InstrumentDataResponse{
    id: String;
    tradingsymbol: String;
    type: String;
    strike_price: String;
    expiry_date: String;
    instrument_token: String;
    exchange_token: String;
    lot_size: String;
    security: String;
    tick_size: String;
    created_at: String;
}

interface Instrument{
    tradingSymbol: String;
    type: String;
    strikePrice: Number;
    expiryDate: Date;
    instrumentToken: String;
    exchangeToken: String;
    lotSize: Number;
    security: String;
    tickSize: Number;
}