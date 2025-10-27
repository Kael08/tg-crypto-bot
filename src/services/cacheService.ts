import { CachedPrice, CacheStorage } from '../types';
import { CACHE_TTL } from '../utils/constants';

export class CacheService {
  private cache: CacheStorage = {};
  private ttl: number;

  constructor(ttl: number = CACHE_TTL) {
    this.ttl = ttl;
  }

  private getCacheKey(coinId: string, currency: string): string {
    return `${coinId}:${currency}`;
  }

  set(coinId: string, currency: string, price: number): void {
    const key = this.getCacheKey(coinId, currency);
    this.cache[key] = {
      price,
      timestamp: Date.now(),
    };
  }

  get(coinId: string, currency: string): number | null {
    const key = this.getCacheKey(coinId, currency);
    const cached = this.cache[key];

    if (!cached) {
      return null;
    }

    const isExpired = Date.now() - cached.timestamp > this.ttl;
    if (isExpired) {
      delete this.cache[key];
      return null;
    }

    return cached.price;
  }

  has(coinId: string, currency: string): boolean {
    return this.get(coinId, currency) !== null;
  }

  clear(): void {
    this.cache = {};
  }

  cleanup(): void {
    const now = Date.now();
    for (const [key, value] of Object.entries(this.cache)) {
      if (now - value.timestamp > this.ttl) {
        delete this.cache[key];
      }
    }
  }

  getStats(): { size: number; ttl: number } {
    return {
      size: Object.keys(this.cache).length,
      ttl: this.ttl,
    };
  }
}

export default new CacheService();
