const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');
const { saveInventory } = require('../../modules/InventoryManager.js');
const inv = require('../../inventory.json');

module.exports = async (Message, client) => {
    const args = Message.content.trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command !== client.prefix + 'unlockall' || args.length > 1) {
        return EmbedMaker(Message.channel.id, "Erreur de syntaxe", `${client.prefix}unlockall [@utilisateur]`, client.avertissement);
    }

    const userMention = Message.mentions.users.first();
    const targetUser = userMention || Message.author;

    const member = Message.guild.members.cache.get(targetUser.id);
    if (!member) {
        return EmbedMaker(Message.channel.id, "Erreur", "Impossible de récupérer les informations de cet utilisateur sur ce serveur", client.erreur);
    }

    try {
        // Réinitialiser l'inventaire de l'utilisateur et ajouter tous les agents
        inv[targetUser.id] = { inventory: [...client.AgentsList] };
        saveInventory();

        const responseMessage = userMention
            ? `L'inventaire de ${targetUser.username} a été mis à jour avec tous les agents disponibles.`
            : `Votre inventaire a été mis à jour avec tous les agents disponibles.`;

        EmbedMaker(Message.channel.id, "Tous les agents débloqués", responseMessage, client.annonce);

    } catch (error) {
        console.error("Erreur lors de la mise à jour de l'inventaire :", error);
        EmbedMaker(Message.channel.id, "Erreur", "Impossible de mettre à jour l'inventaire", client.erreur);
    }

    console.log(`Commande 'unlockall' utilisée par ${Message.author.username} pour ${targetUser.username}`);
    Output(`'unlockall'`, Message.author.username, Message, `null`, `Tous les agents ajoutés pour ${targetUser.username}`);
};
