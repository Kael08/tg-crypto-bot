import dotenv from 'dotenv';
import TelegramBot from 'node-telegram-bot-api';
import { handleStart, handlePrice, handleHelp, handleCallback } from './handlers/commands';

dotenv.config();

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

if (!BOT_TOKEN) {
  console.error('Error: TELEGRAM_BOT_TOKEN is not set in .env file');
  process.exit(1);
}

const bot = new TelegramBot(BOT_TOKEN, { polling: true });

console.log('Telegram Crypto Bot is starting...');

bot.onText(/\/start/, (msg) => handleStart(bot, msg));
bot.onText(/\/price/, (msg) => handlePrice(bot, msg));
bot.onText(/\/help/, (msg) => handleHelp(bot, msg));

bot.on('callback_query', (query) => handleCallback(bot, query));

bot.on('polling_error', (error) => {
  console.error('Polling error:', error.message);
});

bot.on('error', (error) => {
  console.error('Bot error:', error.message);
});

console.log('Bot is running and ready to receive messages!');
console.log('Available commands: /start, /price, /help');

process.on('SIGINT', () => {
  console.log('\nShutting down bot...');
  bot.stopPolling();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\nShutting down bot...');
  bot.stopPolling();
  process.exit(0);
});
