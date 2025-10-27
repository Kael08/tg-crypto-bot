import TelegramBot from 'node-telegram-bot-api';
import priceService from '../services/priceService';
import userPreferencesService from '../services/userPreferencesService';
import { formatPriceMessage } from '../utils/formatter';
import { COINS, CURRENCIES } from '../utils/constants';

export async function handleStart(bot: TelegramBot, msg: TelegramBot.Message): Promise<void> {
  const chatId = msg.chat.id;
  const userId = msg.from?.id || chatId;

  userPreferencesService.clearLastMessageId(userId);

  const currentCurrency = userPreferencesService.getCurrency(userId);
  const currencyName = CURRENCIES[currentCurrency]?.name || 'US Dollar';

  const welcomeMessage = `
Привет! 👋

Я бот для отображения курсов криптовалют.

💱 Текущая валюта: ${currencyName}

🔹 Используйте /price <монеты> для получения цен
   Пример: /price bitcoin ethereum

🔹 Или выберите валюту из меню ниже:
  `;

  const keyboard = {
    inline_keyboard: [
      [
        { text: 'BTC', callback_data: 'coin:bitcoin' },
        { text: 'ETH', callback_data: 'coin:ethereum' },
        { text: 'TRX', callback_data: 'coin:tron' },
      ],
      [
        { text: 'DOGE', callback_data: 'coin:dogecoin' },
        { text: 'SOL', callback_data: 'coin:solana' },
      ],
      [
        { text: '📊 Все курсы', callback_data: 'coin:all' },
      ],
      [
        { text: '💱 Сменить валюту', callback_data: 'show_currencies' },
      ],
    ],
  };

  await bot.sendMessage(chatId, welcomeMessage, { reply_markup: keyboard });
}

export async function handlePrice(bot: TelegramBot, msg: TelegramBot.Message): Promise<void> {
  const chatId = msg.chat.id;
  const userId = msg.from?.id || chatId;
  const messageText = msg.text || '';
  const args = messageText.split(' ').slice(1);

  if (args.length === 0) {
    await bot.sendMessage(
      chatId,
      'Пожалуйста, укажите криптовалюты.\n\nПример:\n/price bitcoin ethereum tron'
    );
    return;
  }

  try {
    await bot.sendChatAction(chatId, 'typing');

    const coinIds = args.map((arg) => arg.toLowerCase());
    const currency = userPreferencesService.getCurrency(userId);
    const prices = await priceService.getPrices(coinIds, currency);

    if (prices.length === 0) {
      await bot.sendMessage(chatId, 'Не удалось найти указанные криптовалюты.');
      return;
    }

    const message = formatPriceMessage(prices, '💰 Текущие цены');
    const lastMessageId = userPreferencesService.getLastMessageId(userId);

    if (lastMessageId) {
      try {
        await bot.editMessageText(message, {
          chat_id: chatId,
          message_id: lastMessageId,
        });
        return;
      } catch (error) {
        console.log('Could not edit message, sending new one');
      }
    }

    const sentMessage = await bot.sendMessage(chatId, message);
    userPreferencesService.setLastMessageId(userId, sentMessage.message_id);
  } catch (error) {
    console.error('Error in /price command:', error);
    await bot.sendMessage(
      chatId,
      '❌ Произошла ошибка при получении цен. Попробуйте позже.'
    );
  }
}

export async function handleHelp(bot: TelegramBot, msg: TelegramBot.Message): Promise<void> {
  const chatId = msg.chat.id;

  const helpMessage = `
📖 Справка по командам:

/start - Главное меню с кнопками
/price <монеты> - Узнать цены криптовалют
/help - Показать эту справку

📝 Примеры использования:

/price bitcoin
/price bitcoin ethereum tron
/price btc eth

🪙 Доступные монеты:
${Object.entries(COINS)
  .map(([symbol, id]) => `• ${symbol} (${id})`)
  .join('\n')}

Вы также можете использовать полные названия монет из CoinGecko API.
  `;

  await bot.sendMessage(chatId, helpMessage);
}

export async function handleCallback(
  bot: TelegramBot,
  query: TelegramBot.CallbackQuery
): Promise<void> {
  const chatId = query.message?.chat.id;
  const messageId = query.message?.message_id;
  const userId = query.from.id;
  const data = query.data;

  if (!chatId || !data) {
    return;
  }

  try {
    await bot.answerCallbackQuery(query.id);

    const [action, value] = data.split(':');

    if (action === 'show_currencies') {
      const keyboard = {
        inline_keyboard: [
          [
            { text: '🇺🇸 USD', callback_data: 'set_currency:usd' },
            { text: '🇪🇺 EUR', callback_data: 'set_currency:eur' },
            { text: '🇷🇺 RUB', callback_data: 'set_currency:rub' },
          ],
          [
            { text: '🔙 Назад', callback_data: 'back_to_menu' },
          ],
        ],
      };

      await bot.editMessageText('Выберите валюту:', {
        chat_id: chatId,
        message_id: messageId,
        reply_markup: keyboard,
      });
      return;
    }

    if (action === 'set_currency') {
      userPreferencesService.setCurrency(userId, value);
      const currencyName = CURRENCIES[value]?.name || value.toUpperCase();

      await bot.editMessageText(`✅ Валюта изменена на ${currencyName}`, {
        chat_id: chatId,
        message_id: messageId,
        reply_markup: {
          inline_keyboard: [[{ text: '🔙 Назад', callback_data: 'back_to_menu' }]],
        },
      });
      return;
    }

    if (action === 'back_to_menu') {
      const currentCurrency = userPreferencesService.getCurrency(userId);
      const currencyName = CURRENCIES[currentCurrency]?.name || 'US Dollar';

      const welcomeMessage = `
Привет! 👋

Я бот для отображения курсов криптовалют.

💱 Текущая валюта: ${currencyName}

🔹 Используйте /price <монеты> для получения цен
   Пример: /price bitcoin ethereum

🔹 Или выберите валюту из меню ниже:
  `;

      const keyboard = {
        inline_keyboard: [
          [
            { text: 'BTC', callback_data: 'coin:bitcoin' },
            { text: 'ETH', callback_data: 'coin:ethereum' },
            { text: 'TRX', callback_data: 'coin:tron' },
          ],
          [
            { text: 'DOGE', callback_data: 'coin:dogecoin' },
            { text: 'SOL', callback_data: 'coin:solana' },
          ],
          [
            { text: '📊 Все курсы', callback_data: 'coin:all' },
          ],
          [
            { text: '💱 Сменить валюту', callback_data: 'show_currencies' },
          ],
        ],
      };

      await bot.editMessageText(welcomeMessage, {
        chat_id: chatId,
        message_id: messageId,
        reply_markup: keyboard,
      });
      return;
    }

    if (action === 'coin') {
      await bot.sendChatAction(chatId, 'typing');
      const currency = userPreferencesService.getCurrency(userId);

      if (value === 'all') {
        const coinIds = Object.values(COINS);
        const prices = await priceService.getPrices(coinIds, currency);
        const message = formatPriceMessage(prices, '💰 Все доступные курсы');

        const keyboard = {
          inline_keyboard: [
            [
              { text: '🔄 Обновить', callback_data: 'coin:all' },
              { text: '🔙 Назад', callback_data: 'back_to_menu' },
            ],
          ],
        };

        try {
          await bot.editMessageText(message, {
            chat_id: chatId,
            message_id: messageId,
            reply_markup: keyboard,
          });
        } catch {
          const sentMessage = await bot.sendMessage(chatId, message, {
            reply_markup: keyboard,
          });
          userPreferencesService.setLastMessageId(userId, sentMessage.message_id);
        }
      } else {
        const prices = await priceService.getPrices([value], currency);

        if (prices.length > 0) {
          const message = formatPriceMessage(prices);
          const keyboard = {
            inline_keyboard: [
              [
                { text: '🔄 Обновить', callback_data: `coin:${value}` },
                { text: '🔙 Назад', callback_data: 'back_to_menu' },
              ],
            ],
          };

          try {
            await bot.editMessageText(message, {
              chat_id: chatId,
              message_id: messageId,
              reply_markup: keyboard,
            });
          } catch {
            const sentMessage = await bot.sendMessage(chatId, message, {
              reply_markup: keyboard,
            });
            userPreferencesService.setLastMessageId(userId, sentMessage.message_id);
          }
        } else {
          await bot.sendMessage(chatId, '❌ Не удалось получить цену.');
        }
      }
    }
  } catch (error) {
    console.error('Error in callback handler:', error);
    await bot.sendMessage(chatId, '❌ Произошла ошибка. Попробуйте позже.');
  }
}
