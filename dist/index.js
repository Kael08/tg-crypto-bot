"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const node_telegram_bot_api_1 = __importDefault(require("node-telegram-bot-api"));
const commands_1 = require("./handlers/commands");
// Load environment variables
dotenv_1.default.config();
// Validate environment variables
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
if (!BOT_TOKEN) {
    console.error('❌ Error: TELEGRAM_BOT_TOKEN is not set in .env file');
    process.exit(1);
}
// Create bot instance
const bot = new node_telegram_bot_api_1.default(BOT_TOKEN, { polling: true });
console.log('🤖 Telegram Crypto Bot is starting...');
// Register command handlers
bot.onText(/\/start/, (msg) => (0, commands_1.handleStart)(bot, msg));
bot.onText(/\/price/, (msg) => (0, commands_1.handlePrice)(bot, msg));
bot.onText(/\/help/, (msg) => (0, commands_1.handleHelp)(bot, msg));
// Register callback query handler
bot.on('callback_query', (query) => (0, commands_1.handleCallback)(bot, query));
// Error handling
bot.on('polling_error', (error) => {
    console.error('❌ Polling error:', error.message);
});
bot.on('error', (error) => {
    console.error('❌ Bot error:', error.message);
});
console.log('✅ Bot is running and ready to receive messages!');
console.log('📝 Available commands: /start, /price, /help');
// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down bot...');
    bot.stopPolling();
    process.exit(0);
});
process.on('SIGTERM', () => {
    console.log('\n🛑 Shutting down bot...');
    bot.stopPolling();
    process.exit(0);
});
//# sourceMappingURL=index.js.map