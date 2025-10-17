const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {

    const args = Message.content.trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command !== client.prefix + 'suggest' || args.length < 1) {
        return EmbedMaker(Message, Message.channel.id, "Erreur de syntaxe", `${client.prefix}suggest <suggestion>`, client.erreur);
    }

    const suggestion = args.join(' ');

    EmbedMaker(Message.channel.id, "Suggestion envoyée", 'Votre suggestion a été envoyé dans le channel admin', client.annonce);
    EmbedMaker(client.suggestChannel, "Nouvelle suggestion", suggestion+'\n- '+Message.author.username, client.avertissement);

    console.log(`Commande 'suggest' utilisée par ${Message.author.username}`);
    Output(`'suggest'`, Message.author.username, Message);
};