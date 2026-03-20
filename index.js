const DiscordJS = require("discord.js");
const dotenv = require("dotenv");
dotenv.config();

console.log("Starting up");

const client = new DiscordJS.Client({
  intents: [ DiscordJS.GatewayIntentBits.Guilds, DiscordJS.GatewayIntentBits.GuildMessages, DiscordJS.GatewayIntentBits.MessageContent
  ],
});
const { REST } = require('@discordjs/rest');
const { Routes } = require('discord-api-types/v9');

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.CLIENT_ID;
const rest = new REST().setToken(token);

client.on("ready", () => {
rest
	.put(Routes.applicationCommands(clientId), { body: [] })
	.then(() => console.log('Successfully deleted all application commands.'))
	.catch(console.error);
});

client.login(token);
