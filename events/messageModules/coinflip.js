const { randomInt } = require('crypto');
const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {

    ChannelId = Message.channel.id;

    let cote = randomInt(1, 3)
    if (cote == 1) {
        resultat = 'Face';
    } else {
        resultat = 'Pile';
    }

    let UserPing = `${Message.author.username}`;

    EmbedMaker(ChannelId, resultat+' !', UserPing, client.avertissement);

    console.log(`Commande 'coinflip' utilisée par ${Message.author.username}\n - ${resultat}`);
    Output(`'coinflip'`, Message.author.username, Message, `null`, `${resultat}`);
};