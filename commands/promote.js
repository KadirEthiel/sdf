const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('promote')
    .setDescription('Promocionar GM o HC'),
  async execute(interaction) {
    await interaction.reply('✅ Promoción realizada (implementar lógica según cargos)');
  }
};