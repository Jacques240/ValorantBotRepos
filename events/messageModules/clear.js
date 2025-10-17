const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {

    const args = Message.content.trim().split(/ +/);
    const command = args.shift().toLowerCase();

    let ClearedMessages = parseInt(args[0]);
    if (!args[0] || ClearedMessages < 1) {
        ClearedMessages = 1;
    }

    ChannelId = Message.channel.id;

    if (command !== client.prefix+'clear' || args.length > 1 || isNaN(ClearedMessages)) {
        return EmbedMaker(ChannelId, "Erreur de syntaxe", client.prefix + "clear\nou\n" + client.prefix +"clear <nombre>", client.avertissement);
    }

    await Message.channel.bulkDelete(ClearedMessages + 1);

    UserPing = `${Message.author}`;

    EmbedMaker(ChannelId, ClearedMessages.toString()+' messages supprimés', 'Commande clear utilisée par '+UserPing, client.utilitaire);

    console.log(`Commande 'clear' utilisée par ${Message.author.username}\n - ${ClearedMessages}`);
    Output(`'clear'`, Message.author.username, Message, `null`, `${ClearedMessages} messages`);
};