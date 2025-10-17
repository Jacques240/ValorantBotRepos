const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {

    try {
        const invite = await channel.createInvite({
            maxAge: 0,
            maxUses: 0
        });

        EmbedMaker(Message.channel.id, "Invitation permanente du serveur", invite.url, client.utilitaire);
    } catch (error) {
        console.error("Erreur lors de la création de l'invitation permanente :", error);
        EmbedMaker(Message.channel.id, "Erreur", "Impossible de créer une invitation permanente pour ce serveur.", client.erreur);
    
    }
    
    console.log(`Commande 'serverinvite' utilisée par ${Message.author.username}`);
    Output(`'serverinvite'`, Message.author.username, Message);
};
