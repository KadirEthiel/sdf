const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const lang = require('../lang');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setup')
    .setDescription('Configura el sistema del bot'),
  async execute(interaction) {
    const serverLang = 'ES'; // Puedes cambiar dinámicamente según tu sistema
    const L = lang[serverLang];

    const embed = new EmbedBuilder()
      .setTitle(L.setupTitle)
      .setDescription(L.setupDesc)
      .setColor('Blue');

    const row = new ActionRowBuilder()
      .addComponents(
        new ButtonBuilder()
          .setCustomId('crear_equipo')
          .setLabel(L.crearEquipo)
          .setStyle(ButtonStyle.Primary),
        new ButtonBuilder()
          .setCustomId('configurar_fichajes')
          .setLabel(L.configurarFichajes)
          .setStyle(ButtonStyle.Secondary)
      );

    await interaction.reply({ embeds: [embed], components: [row] });
  },
};