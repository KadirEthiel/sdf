const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('pasarfo')
    .setDescription('Transferir FO a otro jugador')
    .addUserOption(opt => opt.setName('nuevo').setDescription('Nuevo FO/DT').setRequired(true)),
  async execute(interaction) {
    await interaction.reply('✅ FO transferido (implementar lógica de cambio de DT)');
  }
};