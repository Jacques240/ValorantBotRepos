const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {

    const member = Message.guild.members.cache.get(Message.author.id);
    if (!member) {
        return EmbedMaker(Message.channel.id, "Erreur", "Impossible de trouver vos informations de membre sur ce serveur.", client.erreur);
    }

    try {
        await member.setNickname(null);
        EmbedMaker(Message.channel.id, "Surnom réinitialisé", `Votre surnom a été réinitialisé avec succès.`, client.annonce);
    } catch (error) {
        console.error("Erreur lors de la réinitialisation du surnom :", error);
        EmbedMaker(Message.channel.id, "Erreur", "Impossible de réinitialiser votre surnom.", client.erreur);
    }

    console.log(`Commande 'resetnick' utilisée par ${Message.author.username}`);
    Output(`'resetnick'`, Message.author.username, Message);
};
