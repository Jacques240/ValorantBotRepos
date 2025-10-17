const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');
const { saveInventory } = require('../../modules/InventoryManager.js');
const inv = require('../../inventory.json');

module.exports = async (Message, client) => {
    const args = Message.content.trim().split(/ +/);
    const command = args.shift().toLowerCase();
    const agentsDeBase = client.AgentsDeBase;

    if (command !== client.prefix + 'invreset') {
        return EmbedMaker(Message.channel.id, "Erreur de syntaxe", `${client.prefix}invreset`, client.avertissement);
    }

    const member = Message.guild.members.cache.get(Message.author.id);
    if (!member) {
        return EmbedMaker(Message.channel.id, "Erreur", "Impossible de récupérer vos informations sur ce serveur", client.erreur);
    }

    try {
        // Réinitialisation de l'inventaire avec les agents de base
        inv[Message.author.id] = { inventory: agentsDeBase };
        saveInventory();

        EmbedMaker(Message.channel.id, "Inventaire réinitialisé", "Votre inventaire a été réinitialisé avec les agents de base uniquement", client.annonce);

    } catch (error) {
        console.error("Erreur lors de la réinitialisation de l'inventaire :", error);
        EmbedMaker(Message.channel.id, "Erreur", "Impossible de réinitialiser l'inventaire", client.erreur);
    }

    console.log(`Commande 'invreset' utilisée par ${Message.author.username}`);
    Output(`'invreset'`, Message.author.username, Message, `null`, `null`);
};
