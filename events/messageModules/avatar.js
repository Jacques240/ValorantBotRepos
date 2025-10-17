const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {

    const args = Message.content.trim().split(/ +/);
    const command = args.shift().toLowerCase();

    ChannelId = Message.channel.id;
    user = Message.mentions.users.first();

    if (command !== client.prefix+'avatar' || !user && args.length > 0 || args.length > 1) {
        return EmbedMaker(ChannelId, "Erreur de syntaxe", client.prefix+"avatar\nou\n"+client.prefix+"avatar @user", client.avertissement);
    }

    if (!user) {user = Message.author;}

    Username = Message.author.username;
    UserPing = `avatar de ${user}`;
    AvatarURL = user.displayAvatarURL();

    EmbedMaker(ChannelId, Username, UserPing, client.reussite, AvatarURL);

    console.log(`Commande 'avatar' utilisée par ${Message.author.username}, vers ${user}`);
    Output(`'avatar'`, Message.author.username, Message, `${user.username}`);
};