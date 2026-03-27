const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('disband')
    .setDescription('Disolver un equipo'),
  async execute(interaction) {
    await interaction.reply('✅ Equipo disuelto (implementar lógica completa)');
  }
};