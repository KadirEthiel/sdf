const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setchannel')
    .setDescription('Configurar canales permitidos para comandos'),
  async execute(interaction) {
    await interaction.reply('✅ Canal configurado (implementar lógica)');
  }
};