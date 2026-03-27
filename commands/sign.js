const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const languages = require('../lang');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('sign')
    .setDescription('Fichar un jugador')
    .addUserOption(opt => opt.setName('jugador').setDescription('Jugador a fichar').setRequired(true)),
  async execute(interaction, lang) {
    const data = JSON.parse(fs.readFileSync('./data/teams.json'));
    const serverId = interaction.guildId;
    const server = data.servidores[serverId];
    const jugador = interaction.options.getUser('jugador');

    const equipo = server.equipos.find(e => e.dt === interaction.user.id);
    if (!equipo) return interaction.reply({ content: lang.mensajes.noEsDT, ephemeral: true });

    if (server.equipos.some(e => e.jugadores.find(j => j.id === jugador.id))) {
      return interaction.reply({ content: '❌ Ese jugador ya tiene equipo', ephemeral: true });
    }

    equipo.jugadores.push({ id: jugador.id });
    const member = await interaction.guild.members.fetch(jugador.id);

    // quitar Free Agent
    const freeRole = interaction.guild.roles.cache.find(r => r.name === 'Free Agent');
    if (freeRole) await member.roles.remove(freeRole);

    // dar rol del equipo
    const role = interaction.guild.roles.cache.find(r => r.name === equipo.rol);
    if (role) await member.roles.add(role);

    fs.writeFileSync('./data/teams.json', JSON.stringify(data, null, 2));
    await interaction.reply({ content: lang.mensajes.jugadorFichado(jugador.username) });
  }
};