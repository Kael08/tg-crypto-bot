import axios, { AxiosInstance } from 'axios';
import { CoinGeckoResponse, CoinPrice } from '../types';
import { API_URL, API_TIMEOUT } from '../utils/constants';

export class CoinGeckoService {
  private axiosInstance: AxiosInstance;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: API_URL,
      timeout: API_TIMEOUT,
      headers: {
        'Accept': 'application/json',
      },
    });
  }

  async getPrices(coinIds: string[], currency: string = 'usd'): Promise<CoinPrice[]> {
    try {
      const ids = coinIds.join(',');
      const response = await this.axiosInstance.get<CoinGeckoResponse>(
        '/simple/price',
        {
          params: {
            ids,
            vs_currencies: currency,
          },
        }
      );

      return this.transformResponse(response.data, currency);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(`CoinGecko API error: ${error.message}`);
      }
      throw error;
    }
  }

  async getPrice(coinId: string, currency: string = 'usd'): Promise<CoinPrice | null> {
    const prices = await this.getPrices([coinId], currency);
    return prices[0] || null;
  }

  private transformResponse(data: CoinGeckoResponse, currency: string): CoinPrice[] {
    const timestamp = Date.now();
    const prices: CoinPrice[] = [];

    for (const [coinId, currencyData] of Object.entries(data)) {
      if (currencyData && currencyData[currency] !== undefined) {
        prices.push({
          coinId,
          symbol: coinId.toUpperCase().slice(0, 3), 
          price: currencyData[currency],
          currency,
          timestamp,
        });
      }
    }

    return prices;
  }

  async validateCoinId(coinId: string): Promise<boolean> {
    try {
      await this.getPrice(coinId);
      return true;
    } catch {
      return false;
    }
  }
}

export default new CoinGeckoService();
