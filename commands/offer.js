const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('offer')
    .setDescription('Hacer oferta a un jugador')
    .addUserOption(opt => opt.setName('jugador').setDescription('Jugador a ofrecer').setRequired(true)),
  async execute(interaction) {
    await interaction.reply('✅ Oferta enviada (implementación completa según tu sistema de fichajes)');
  }
};