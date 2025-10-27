import coinGeckoService from './coinGeckoService';
import cacheService from './cacheService';
import { CoinPrice } from '../types';

export class PriceService {
  async getPrices(coinIds: string[], currency: string = 'usd'): Promise<CoinPrice[]> {
    const results: CoinPrice[] = [];
    const coinsToFetch: string[] = [];

    for (const coinId of coinIds) {
      const cachedPrice = cacheService.get(coinId, currency);
      if (cachedPrice !== null) {
        results.push({
          coinId,
          symbol: coinId.toUpperCase().slice(0, 3),
          price: cachedPrice,
          currency,
          timestamp: Date.now(),
        });
      } else {
        coinsToFetch.push(coinId);
      }
    }

    if (coinsToFetch.length > 0) {
      const freshPrices = await coinGeckoService.getPrices(coinsToFetch, currency);

      for (const priceData of freshPrices) {
        cacheService.set(priceData.coinId, currency, priceData.price);
        results.push(priceData);
      }
    }

    return results;
  }

  async getPrice(coinId: string, currency: string = 'usd'): Promise<CoinPrice | null> {
    const cachedPrice = cacheService.get(coinId, currency);

    if (cachedPrice !== null) {
      return {
        coinId,
        symbol: coinId.toUpperCase().slice(0, 3),
        price: cachedPrice,
        currency,
        timestamp: Date.now(),
      };
    }

    const priceData = await coinGeckoService.getPrice(coinId, currency);

    if (priceData) {
      cacheService.set(coinId, currency, priceData.price);
    }

    return priceData;
  }

  clearCache(): void {
    cacheService.clear();
  }
}

export default new PriceService();
