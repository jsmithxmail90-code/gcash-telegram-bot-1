require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

// Get token from .env file
const token = process.env.TELEGRAM_BOT_TOKEN;
const userId = parseInt(process.env.YOUR_USER_ID);

// Create bot
const bot = new TelegramBot(token, { polling: true });

console.log('🤖 Bot is starting...');

// Check if user is authorized
function isAuthorized(chatId) {
  return chatId === userId;
}

// START command
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  
  if (!isAuthorized(chatId)) {
    return bot.sendMessage(chatId, '❌ Access denied. Not authorized.');
  }

  bot.sendMessage(chatId,
    `👋 Welcome to GCash Bot!\n\n` +
    `Available Commands:\n` +
    `/send <amount> <phone> - Send money\n` +
    `/balance - Check balance\n` +
    `/help - Show help\n\n` +
    `Example:\n` +
    `/send 500 09123456789`
  );
});

// HELP command
bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  
  if (!isAuthorized(chatId)) {
    return bot.sendMessage(chatId, '❌ Not authorized.');
  }

  bot.sendMessage(chatId,
    `📚 How to use:\n\n` +
    `1️⃣ Send Money:\n` +
    `   /send 500 09123456789\n` +
    `   Format: /send <amount> <phone>\n\n` +
    `2️⃣ Check Balance:\n` +
    `   /balance\n\n` +
    `3️⃣ View Help:\n` +
    `   /help`
  );
});

// SEND command
bot.onText(/\/send (.+)/, (msg, match) => {
  const chatId = msg.chat.id;
  
  if (!isAuthorized(chatId)) {
    return bot.sendMessage(chatId, '❌ Not authorized.');
  }

  try {
    const args = match[1].trim().split(' ');
    const amount = parseFloat(args[0]);
    const phone = args[1];

    if (!amount || !phone || amount <= 0) {
      return bot.sendMessage(chatId,
        `❌ Invalid format!\n\n` +
        `Use: /send <amount> <phone>\n` +
        `Example: /send 500 09123456789`
      );
    }

    if (!/^\d{10,11}$/.test(phone)) {
      return bot.sendMessage(chatId,
        `❌ Invalid phone number!\n` +
        `Must be 10-11 digits like: 09123456789`
      );
    }

    bot.sendMessage(chatId,
      `⏳ Processing...\n\n` +
      `Amount: ₱${amount}\n` +
      `Recipient: ${phone}\n\n` +
      `Status: Demo Mode\n` +
      `(Connect to real GCash API to send actual money)`
    );

    setTimeout(() => {
      const success = Math.random() > 0.3;
      
      if (success) {
        const txnId = 'TXN' + Date.now();
        bot.sendMessage(chatId,
          `✅ Payment Successful!\n\n` +
          `Amount: ₱${amount}\n` +
          `Recipient: ${phone}\n` +
          `Transaction ID: ${txnId}\n` +
          `Status: Completed`
        );
      } else {
        bot.sendMessage(chatId,
          `❌ Payment Failed\n\n` +
          `Amount: ₱${amount}\n` +
          `Reason: Insufficient balance\n` +
          `Try again later.`
        );
      }
    }, 2000);

  } catch (error) {
    bot.sendMessage(chatId, '❌ An error occurred. Try again.');
  }
});

// BALANCE command
bot.onText(/\/balance/, (msg) => {
  const chatId = msg.chat.id;
  
  if (!isAuthorized(chatId)) {
    return bot.sendMessage(chatId, '❌ Not authorized.');
  }

  bot.sendMessage(chatId,
    `💰 GCash Balance\n\n` +
    `Balance: ₱5,000.00\n` +
    `Last Updated: Now\n\n` +
    `⚠️ Demo Mode\n` +
    `(Connect to real GCash API to see actual balance)`
  );
});

// Handle polling errors
bot.on('polling_error', (error) => {
  console.error('Polling error:', error.code);
});

console.log('✅ Bot is running! Waiting for commands...');
