const languages = require('../lang');

module.exports = {
  async execute(interaction, client) {
    const serverId = interaction.guildId;
    const langCode = "ES"; // Aquí podrías cargar el idioma del servidor desde data
    const lang = languages[langCode];

    if (interaction.isChatInputCommand()) {
      const command = client.commands.get(interaction.commandName);
      if (!command) return;
      try {
        await command.execute(interaction, lang);
      } catch (error) {
        console.error(error);
        await interaction.reply({ content: '❌ Error ejecutando el comando', ephemeral: true });
      }
    }

    if (interaction.isButton()) {
      if (interaction.customId === 'crear_equipo') {
        await interaction.reply('✅ Vamos a crear un equipo');
      }
      if (interaction.customId === 'configurar_fichajes') {
        await interaction.reply('✅ Configura el canal de fichajes');
      }
    }
  }
};