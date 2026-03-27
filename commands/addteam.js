const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const languages = require('../lang');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('addteam')
    .setDescription('Agregar un nuevo equipo')
    .addStringOption(opt => opt.setName('nombre').setDescription('Nombre del equipo').setRequired(true))
    .addStringOption(opt => opt.setName('rol').setDescription('Rol del equipo').setRequired(true))
    .addStringOption(opt => opt.setName('logo').setDescription('Emoji o logo del equipo').setRequired(false)),
  async execute(interaction, lang) {
    const serverId = interaction.guildId;
    const data = JSON.parse(fs.readFileSync('./data/teams.json'));
    if (!data.servidores[serverId]) data.servidores[serverId] = { idioma: 'ES', equipos: [], release: true };

    const nombre = interaction.options.getString('nombre');
    const rol = interaction.options.getString('rol');
    const logo = interaction.options.getString('logo') || '';

    if (data.servidores[serverId].equipos.find(e => e.nombre.toLowerCase() === nombre.toLowerCase())) {
      return interaction.reply({ content: '❌ Ese equipo ya existe', ephemeral: true });
    }

    data.servidores[serverId].equipos.push({ nombre, rol, logo, jugadores: [], dt: null, gm: null, hc: null });
    fs.writeFileSync('./data/teams.json', JSON.stringify(data, null, 2));

    await interaction.reply({ content: lang.mensajes.equipoCreado(nombre) });
  }
};