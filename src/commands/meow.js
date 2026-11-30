
const {
    SlashCommandBuilder,
    InteractionContextType,
    ApplicationIntegrationType
} = require('discord.js');

const meowMessages = [
    'Meow :3',
    'Mrrrrp~ >w<',
    'Miauuu! ^w^',
    'Meeeeow!',
];

module.exports = {
    data: new SlashCommandBuilder()
        .setName('meow')
        .setDescription('BOT meows because you wanted so')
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
        const randomMessage = meowMessages[
            Math.floor(Math.random() * meowMessages.length)
        ];

        await interaction.reply(randomMessage);
    }
};
