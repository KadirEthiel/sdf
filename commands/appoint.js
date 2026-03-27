const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('appoint')
    .setDescription('Designar GM o HC a un jugador')
    .addUserOption(opt => opt.setName('jugador').setDescription('Jugador a designar').setRequired(true))
    .addStringOption(opt => opt.setName('cargo').setDescription('GM o HC').setRequired(true)),
  async execute(interaction) {
    await interaction.reply('✅ Jugador designado (implementar lógica completa)');
  }
};