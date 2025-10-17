const { randomInt } = require('crypto');
const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {

    ChannelId = Message.channel.id;

    let GamemodesList = [
        'Non-Classé',
        'Classé',
        'Vélocité',
        'Spike Rush',
        'Intensification',
        'Combat à Mort',
        'Combat à Mort (Équipe)'
    ]

    gamemode = GamemodesList[randomInt(0, GamemodesList.length - 1)];

    EmbedMaker(ChannelId, 'Mode de jeu choisi :', gamemode, client.annonce);

    console.log(`Commande 'randomgame' utilisée par ${Message.author.username}\n - ${gamemode}`);
    Output(`'randomgame'`, Message.author.username, Message, `null`, `${gamemode}`);
};