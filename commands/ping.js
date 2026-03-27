const { SlashCommandBuilder } = require('discord.js');
const lang = require('../lang');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Comprueba si el bot responde'),
  async execute(interaction) {
    const serverLang = 'ES';
    await interaction.reply(lang[serverLang].pingReply);
  },
};