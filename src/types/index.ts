export interface CoinGeckoResponse {
  [coinId: string]: {
    [currency: string]: number;
  };
}

export interface CoinPrice {
  coinId: string;
  symbol: string;
  price: number;
  currency: string;
  timestamp: number;
}

export interface CachedPrice {
  price: number;
  timestamp: number;
}

export interface ParsedCallbackData {
  action: 'coin' | 'refresh' | 'back' | 'currency';
  coinId?: string;
  currency?: string;
}

export interface CacheStorage {
  [key: string]: CachedPrice;
}

export interface CoinMap {
  [symbol: string]: string;
}

export interface CurrencyInfo {
  symbol: string;
  name: string;
}

export interface BotStats {
  apiRequests: number;
  cacheHits: number;
  lastUpdate: Date | null;
}
