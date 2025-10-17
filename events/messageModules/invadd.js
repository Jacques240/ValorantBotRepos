const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');
const { saveInventory } = require('../../modules/InventoryManager.js');
const inv = require('../../inventory.json');

module.exports = async (Message, client) => {
    const args = Message.content.trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command !== client.prefix + 'invadd' || args.length < 1) {
        return EmbedMaker(Message.channel.id, "Erreur de syntaxe", `${client.prefix}invadd Agent`, client.avertissement);
    }

    const member = Message.guild.members.cache.get(Message.author.id);
    if (!member) {
        return EmbedMaker(Message.channel.id, "Erreur", "Impossible de récupérer vos informations sur ce serveur", client.erreur);
    }

    const newAgent = args.join(' ');
    const agentLowerCase = newAgent.toLowerCase();
    const agentInfo = client.AgentsList.find(agent => agent.toLowerCase() === agentLowerCase);

    try {

        // Vérifier si l'agent à ajouter est dans la liste d'agents de base
        if (!client.AgentsList.map(agent => agent.toLowerCase()).includes(agentLowerCase)) {
            return EmbedMaker(Message.channel.id, "Erreur", `L'agent **${newAgent}** n'est pas un agent valide`, client.avertissement);
        }

        // Initialiser l'inventaire de l'utilisateur s'il n'existe pas encore
        if (!inv[Message.author.id].inventory) {
            // Ajouter tous les agents de base à l'inventaire initial
            inv[Message.author.id] = { inventory: client.AgentsDeBase };
            saveInventory();

            EmbedMaker(Message.channel.id, "Inventaire initialisé", `Vous possédez maintenant **${client.AgentsDeBase.join(', ')}**`, client.annonce);
        }

        // Vérifier si l'agent est déjà dans l'inventaire de l'utilisateur
        if (inv[Message.author.id].inventory.map(agent => agent.toLowerCase()).includes(agentLowerCase)) {
            return EmbedMaker(Message.channel.id, "Attention", "Vous possédez déjà cet agent dans votre inventaire", client.avertissement);
        }

        // Ajouter l'agent à l'inventaire de l'utilisateur
        else {
            inv[Message.author.id].inventory.push(agentInfo);
            saveInventory();

            EmbedMaker(Message.channel.id, "Agent ajouté", `Vous possédez maintenant **${agentInfo}**`, client.annonce);
        }

    } catch (error) {
        console.error("Erreur lors de l'ajout de l'agent :", error);
        EmbedMaker(Message.channel.id, "Erreur", "Impossible d'ajouter l'agent dans l'inventaire", client.erreur);
    }

    console.log(`Commande 'invadd' utilisée par ${Message.author.username}\n - ${agentInfo}`);
    Output(`'invadd'`, Message.author.username, Message, `null`, `${agentInfo}`);
};
