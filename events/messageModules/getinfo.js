const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {

    const args = Message.content.trim().split(/ +/);
    const command = args.shift().toLowerCase();

    ChannelId = Message.channel.id;
    user = Message.mentions.users.first();

    if (command !== client.prefix+'getinfo' || !user && args.length > 0 || args.length > 1) {
        return EmbedMaker(ChannelId, "Erreur de syntaxe", client.prefix+"getinfo\nou\n"+client.prefix+"getinfo @user", client.avertissement);
    }

    if (!user) {user = Message.author;}

    const Username = user.username;
    const UserPing = `${user}`;
    const AvatarURL = user.displayAvatarURL();

    const embedDescription = `User: ${UserPing}\nUsername: ${Username}\n[Avatar](${AvatarURL})`;

    EmbedMaker(ChannelId, "Informations obtenues !", embedDescription, client.reussite, AvatarURL);

    // Optional: Log the interaction to the console for debugging
    console.log(`Commande 'getinfo' utilisée par ${Message.author.username}, vers ${user.username}`);
    Output(`'getinfo'`, Message.author.username, Message, `${user.username}`);
};