const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {

    const args = Message.content.trim().split(/ +/);
    const command = args.shift().toLowerCase();

    const user = Message.mentions.users.first();
    const ChannelId = Message.channel.id;

    if (command !== client.prefix+'report' || !user || args[0] !== `<@${user.id}>`) {
        return EmbedMaker(ChannelId, "Erreur de syntaxe", client.prefix+"report @user motif", client.erreur);
    }

    const motif = args.slice(1).join(" "); // Joins the rest of the args as the motif

    const description = `${Message.author} accuse ${user} de ${motif}`;
    EmbedMaker(ChannelId, "Accusation", description, client.avertissement);

    console.log(`Commande 'report' utilisée par ${Message.author.username}`);
    Output(`'report'`, Message.author.username, Message, `${user}`);
};



