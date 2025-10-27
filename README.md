# Telegram Crypto Bot

Telegram-бот для отображения актуальных курсов криптовалют с использованием CoinGecko API.

## Функциональность

- **Команда /price** - получение цен указанных криптовалют
- **Inline-интерфейс** - удобное меню с кнопками для быстрого доступа
- **Кэширование** - оптимизация запросов к API
- **Поддержка множества монет** - BTC, ETH, TRX, DOGE, SOL

## Требования

- Node.js 18 или вфше
- npm
- Telegram Bot Token

## Установка и запуск

### 1. Клонирование репозитория

```bash
git clone https://github.com/yourusername/tg-crypto-bot.git
cd tg-crypto-bot
```

### 2. Установка зависимостей

```bash
npm install
```

### 3. Настройка переменных окружения

Создайте файл `.env` на основе `.env.example`:

```bash
cp .env.example .env
```

Откройте `.env` и укажите ваш токен бота:

```env
TELEGRAM_BOT_TOKEN=your_bot_token_here
COINGECKO_API_URL=https://api.coingecko.com/api/v3
CACHE_TTL=60
```

### 4. Запуск бота

#### Режим разработки (с автоперезагрузкой):

```bash
npm run dev
```

#### Продакшн режим:

```bash
npm run build
npm start
```

## Использование

### Команды

- `/start` - показать главное меню с кнопками
- `/price <монеты>` - узнать цены криптовалют
- `/help` - показать справку по командам

### Примеры использования команды /price

```
/price bitcoin
/price bitcoin ethereum tron
/price btc eth sol
```

### Inline-интерфейс

После команды `/start` появится меню с кнопками для быстрого доступа к популярным криптовалютам:

- BTC (Bitcoin)
- ETH (Ethereum)
- TRX (Tron)
- DOGE (Dogecoin)
- SOL (Solana)
- Все курсы

## Структура проекта

commands.ts             # Обработчики команд бота
cacheService.ts         # Сервис кэширования
coinGeckoService.ts     # Сервис работы с CoinGecko API
priceService.ts         # Основной сервис получения цен
types/index.ts          # TypeScript типы
constants.ts            # Константы и конфигурация
formatter.ts            # Утилиты форматирования
index.ts                # Точка входа

## Технологии

- **Node.js** - среда выполнения JavaScript
- **TypeScript** - типизированный JavaScript
- **node-telegram-bot-api** - библиотека для работы с Telegram Bot API
- **axios** - HTTP клиент для запросов к CoinGecko API
- **dotenv** - загрузка переменных окружения

## API

Бот использует публичный API CoinGecko:
- Документация: https://www.coingecko.com/api/documentation
- Регистрация не требуется
- Бесплатное использование

## Примеры ответов бота

### Команда /price bitcoin ethereum

```
Текущие цены

BTC: $67,431.00
ETH: $2,754.32

Обновлено: 26.10.2025, 15:30:45
```

### Inline-кнопка BTC

```
BTC: $67,431.00

Обновлено: 26.10.2025, 15:30:45
```

## Отладка

Для просмотра логов в режиме разработки:

```bash
npm run dev
```

Логи будут отображаться в консоли, включая:
- Статус запуска бота
- Получение команд от пользователей
- Ошибки API или сети

## Лицензия

ISC

## Автор

Mingiyan
