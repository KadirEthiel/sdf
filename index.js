require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { Client, Collection, GatewayIntentBits, REST, Routes } = require('discord.js');

// Crear cliente 
const client = new Client({ 
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ] 
});
client.commands = new Collection();

// Leer archivos de comandos
const commandFiles = fs.readdirSync(path.join(__dirname, 'commands')).filter(f => f.endsWith('.js'));
const commands = [];

for (const file of commandFiles) {
    const command = require(`./commands/${file}`);
    if (!command.data || typeof command.data.toJSON !== 'function') {
        console.warn(`⚠️ El comando ${file} no tiene un SlashCommandBuilder válido`);
        continue;
    }
    commands.push(command.data.toJSON());
    client.commands.set(command.data.name, command);
}

// Registrar comandos globales
const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

(async () => {
    try {
        console.log('🌐 Registrando comandos slash globales...');
        await rest.put(Routes.applicationCommands(process.env.CLIENT_ID), { body: commands });
        console.log('✅ Comandos registrados globalmente');
    } catch (error) {
        console.error(error);
    }
})();

// Evento clientReady
client.once('clientReady', () => {
    console.log(`🤖 Bot listo como ${client.user.tag}`);
});

// Interacciones
client.on('interactionCreate', async interaction => {
    if (interaction.isChatInputCommand()) {
        const command = client.commands.get(interaction.commandName);
        if (!command) return;

        try {
            await command.execute(interaction);
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: '❌ Error ejecutando el comando', ephemeral: true });
        }
    }
});

// Login
client.login(process.env.TOKEN);