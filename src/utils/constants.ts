import { CoinMap, CurrencyInfo } from '../types';

export const COINS: CoinMap = {
  'BTC': 'bitcoin',
  'ETH': 'ethereum',
  'TRX': 'tron',
  'DOGE': 'dogecoin',
  'SOL': 'solana'
};

export const COIN_IDS_TO_SYMBOLS: { [key: string]: string } = {
  'bitcoin': 'BTC',
  'ethereum': 'ETH',
  'tron': 'TRX',
  'dogecoin': 'DOGE',
  'solana': 'SOL'
};

export const CURRENCIES: { [key: string]: CurrencyInfo } = {
  'usd': { symbol: '$', name: 'US Dollar' },
  'eur': { symbol: '€', name: 'Euro' },
  'rub': { symbol: '₽', name: 'Russian Ruble' }
};

export const API_URL = process.env.COINGECKO_API_URL || 'https://api.coingecko.com/api/v3';
export const API_TIMEOUT = 5000;

export const CACHE_TTL = parseInt(process.env.CACHE_TTL || '60') * 1000;
