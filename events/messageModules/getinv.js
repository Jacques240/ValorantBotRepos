const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');
const { ensureDefaultAgents } = require('../../modules/InventoryManager.js');
const inv = require('../../inventory.json');

module.exports = async (Message, client) => {
    const args = Message.content.trim().split(/ +/);
    const command = args.shift().toLowerCase();

    // Vérifier la commande et la syntaxe
    if (command !== client.prefix + 'getinv' ||args.length > 1) {
        return EmbedMaker(Message.channel.id, "Erreur de syntaxe", `${client.prefix}getinv [@utilisateur]`, client.avertissement);
    }

    const member = Message.guild.members.cache.get(Message.author.id);
    if (!member) {
        return EmbedMaker(Message.channel.id, "Erreur", "Impossible de récupérer vos informations sur ce serveur", client.erreur);
    }

    // Détection de l'utilisateur mentionné dans la commande
    const userMention = Message.mentions.users.first();
    const targetUser = userMention || Message.author;
    const userId = targetUser.id;
    console.log('Agents de base:', client.AgentsDeBase);
    ensureDefaultAgents(userId, client); 

    try {

        // Vérification si l'utilisateur possède un inventaire
        if (!inv[userId] || !inv[userId].inventory || inv[userId].inventory.length === 0) {
            const responseMessage = userMention
                ? `${targetUser.username} ne possède aucun agent dans son inventaire.`
                : `Vous ne possédez aucun agent dans votre inventaire.`;
            return EmbedMaker(Message.channel.id, "Inventaire vide", responseMessage, client.information);
        }

        const userInventory = inv[userId].inventory.map(agent => `• ${agent}`).join('\n');

        // Message pour l'utilisateur mentionné ou l'auteur de la commande
        const responseMessage = userMention
            ? `${targetUser.username} possède les agents suivants :\n\n${userInventory}`
            : `Vous possédez les agents suivants :\n\n${userInventory}`;

        EmbedMaker(Message.channel.id, "Inventaire de l'utilisateur", responseMessage, client.information);

    } catch (error) {
        console.error("Erreur lors de la récupération de l'inventaire :", error);
        EmbedMaker(Message.channel.id, "Erreur", "Impossible de récupérer l'inventaire de l'utilisateur", client.erreur);
    }

    console.log(`Commande 'getinv' utilisée par ${Message.author.username} pour ${targetUser.username}`);
    Output(`'getinv'`, Message.author.username, Message, `null`, `${targetUser.username}`);
};