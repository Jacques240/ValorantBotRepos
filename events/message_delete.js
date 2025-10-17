const EmbedMaker = require('../modules/MessageEmbedMaker');

module.exports = (client, Message) => {
    if (Message.author.bot) return;

    EmbedMaker(client.outputChannel, "Message supprimé", `${Message.author.username} a supprimé :\n"${Message}"\n\nDans le channel :\n${Message.channel}`, client.avertissement);
};