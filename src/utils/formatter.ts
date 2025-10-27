import { CoinPrice } from '../types';
import { CURRENCIES, COIN_IDS_TO_SYMBOLS } from './constants';

export function formatPrice(price: number): string {
  if (price >= 1) {
    return price.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  } else if (price >= 0.01) {
    return price.toLocaleString('en-US', {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3,
    });
  } else {
    return price.toLocaleString('en-US', {
      minimumFractionDigits: 6,
      maximumFractionDigits: 6,
    });
  }
}

export function formatCoinPrice(coinPrice: CoinPrice): string {
  const currencyInfo = CURRENCIES[coinPrice.currency];
  const symbol = currencyInfo ? currencyInfo.symbol : '$';
  return `${symbol}${formatPrice(coinPrice.price)}`;
}

export function getCoinSymbol(coinId: string): string {
  return COIN_IDS_TO_SYMBOLS[coinId] || coinId.toUpperCase().slice(0, 3);
}

export function formatPriceMessage(prices: CoinPrice[], title?: string): string {
  if (prices.length === 0) {
    return 'Цены не найдены';
  }

  const lines: string[] = [];

  if (title) {
    lines.push(title);
    lines.push('');
  }

  for (const price of prices) {
    const symbol = getCoinSymbol(price.coinId);
    const formattedPrice = formatCoinPrice(price);
    lines.push(`${symbol}: ${formattedPrice}`);
  }

  const timestamp = new Date(prices[0].timestamp);
  lines.push('');
  lines.push(`Обновлено: ${timestamp.toLocaleString('ru-RU')}`);

  return lines.join('\n');
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}
