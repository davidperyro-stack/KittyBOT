
const {
    SlashCommandBuilder,
    InteractionContextType,
    ApplicationIntegrationType
} = require('discord.js');

const answers = [
    'No.',
    'Yes.',
    'Maybe',
    'idk ask a trusted adult',
    'YES.',
    'NO.',
    'yes but no',
    'no but yes',
    'you wont belive what im about to say (no)',
    'you wont belive what im about to say (yes)'
];

module.exports = {
    data: new SlashCommandBuilder()
        .setName('8ball')
        .setDescription('Ask BOT a question (he wont listen and will randomly say some bs)')
        .addStringOption(option =>
            option.setName('question')
                .setDescription('write a question')
                .setRequired(true)
        )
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
        const question = interaction.options.getString('question');

        const randomAnswer = answers[
            Math.floor(Math.random() * answers.length)
        ];

        await interaction.reply({
            content: `**Question:** ${question}\n**KittyBOT says:** ${randomAnswer}`
        });
    }
};
