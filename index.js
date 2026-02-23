const { Client, GatewayIntentBits } = require("discord.js");
require("dotenv").config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.on("messageCreate", (message) => {
  if (message.author.bot) return;
  message.reply({
    content: "Hello From BOT",
  });
});

client.on("interactionCreate", (interaction) => {
  console.log(interaction);
  interaction.reply("pong");
});

client.login(process.env.TOKEN);
