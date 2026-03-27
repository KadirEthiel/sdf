const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setrole')
    .setDescription('Configurar roles que pueden usar el bot'),
  async execute(interaction) {
    await interaction.reply('✅ Rol configurado (implementar lógica)');
  }
};