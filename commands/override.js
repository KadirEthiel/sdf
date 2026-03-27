const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('override')
    .setDescription('Editar equipo')
    .addStringOption(opt => opt.setName('editar').setDescription('Campo a editar (nombre/logo/rol)').setRequired(true))
    .addStringOption(opt => opt.setName('valor').setDescription('Nuevo valor').setRequired(true)),
  async execute(interaction) {
    await interaction.reply('✅ Equipo editado (implementar lógica completa según override)');
  }
};