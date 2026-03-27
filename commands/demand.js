const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const languages = require('../lang');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('demand')
    .setDescription('Salir del equipo'),
  async execute(interaction, lang) {
    const data = JSON.parse(fs.readFileSync('./data/teams.json'));
    const serverId = interaction.guildId;
    const server = data.servidores[serverId];

    if (!server.release) return interaction.reply({ content: '❌ Sistema desactivado', ephemeral: true });

    const equipo = server.equipos.find(e => e.jugadores.find(j => j.id === interaction.user.id));
    if (!equipo) return interaction.reply({ content: '❌ No estás en un equipo', ephemeral: true });

    equipo.jugadores = equipo.jugadores.filter(j => j.id !== interaction.user.id);

    const member = await interaction.guild.members.fetch(interaction.user.id);
    const nombresRoles = server.equipos.map(e => e.rol);

    for (const role of member.roles.cache.values()) {
      if (nombresRoles.includes(role.name)) await member.roles.remove(role);
    }

    const freeRole = interaction.guild.roles.cache.find(r => r.name === 'Free Agent');
    if (freeRole) await member.roles.add(freeRole);

    fs.writeFileSync('./data/teams.json', JSON.stringify(data, null, 2));
    await interaction.reply({ content: lang.mensajes.freeAgent });
  }
};