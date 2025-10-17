const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {
    const args = Message.content.trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command !== client.prefix + 'nick' || args.length < 1) {
        return EmbedMaker(Message.channel.id, "Erreur de syntaxe", `${client.prefix}nick NouveauSurnom`, client.avertissement);
    }

    const member = Message.guild.members.cache.get(Message.author.id);
    if (!member) {
        return EmbedMaker(Message.channel.id, "Erreur", "Impossible de récupérer vos informations sur ce serveur.", client.erreur);
    }

    const newNickname = args.join(' ');

    try {
        await member.setNickname(newNickname);
        EmbedMaker(Message.channel.id, "Surnom modifié", `Votre surnom a été modifié en "${newNickname}".`, client.annonce);
    } catch (error) {
        console.error("Erreur lors de la modification du surnom :", error);
        EmbedMaker(Message.channel.id, "Erreur", "Impossible de modifier votre surnom.", client.erreur);
    }

    console.log(`Commande 'nick' utilisée par ${Message.author.username}\n - ${newNickname}`);
    Output(`'nick'`, Message.author.username, Message, `null`, `${newNickname}`);
};
