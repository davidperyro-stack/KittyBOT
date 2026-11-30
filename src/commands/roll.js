
const {
    SlashCommandBuilder,
    InteractionContextType,
    ApplicationIntegrationType
} = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('roll')
        .setDescription('Roll a six-sided dice. why? idk i dont care')
        .setContexts(
            InteractionContextType.Guild,
            InteractionContextType.BotDM,
            InteractionContextType.PrivateChannel
        )
        .setIntegrationTypes(
            ApplicationIntegrationType.GuildInstall,
            ApplicationIntegrationType.UserInstall
        ),

    async execute(interaction) {
        const result = Math.floor(Math.random() * 6) + 1;

        await interaction.reply(`You rolled a **${result}**!`);
    },
};
