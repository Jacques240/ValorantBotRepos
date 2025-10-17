const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');
const { saveInventory } = require('../../modules/InventoryManager.js');
const inv = require('../../inventory.json');

module.exports = async (Message, client) => {
    const args = Message.content.trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command !== client.prefix + 'invremove' || args.length < 1) {
        return EmbedMaker(Message.channel.id, "Erreur de syntaxe", `${client.prefix}invremove <agent>`, client.avertissement);
    }

    const member = Message.guild.members.cache.get(Message.author.id);
    if (!member) {
        return EmbedMaker(Message.channel.id, "Erreur", "Impossible de récupérer vos informations sur ce serveur", client.erreur);
    }

    const agentToRemove = args.join(' ');
    const agentLowerCase = agentToRemove.toLowerCase();
    const agentInfo = client.AgentsList.find(agent => agent.toLowerCase() === agentLowerCase);

    try {
        
        const index = inv[Message.author.id].inventory.indexOf(agentInfo);

        if (!client.AgentsList.map(agent => agent.toLowerCase()).includes(agentLowerCase)) {
            return EmbedMaker(Message.channel.id, "Erreur", `L'agent **${agentToRemove}** n'est pas un agent valide`, client.avertissement);
        }

        if (!inv[Message.author.id] || !inv[Message.author.id].inventory.map(agent => agent.toLowerCase()).includes(agentLowerCase)) {
            return EmbedMaker(Message.channel.id, "Attention", "Vous ne possédez pas cet agent dans votre inventaire", client.avertissement);
        }

        else if (index !== -1) {
            inv[Message.author.id].inventory.splice(index, 1);
            saveInventory();
            EmbedMaker(Message.channel.id, "Agent retiré", `Vous avez retiré **${agentInfo}** de votre inventaire.`, client.annonce);
        } else {
            return EmbedMaker(Message.channel.id, "Erreur", "Impossible de retirer l'agent de l'inventaire", client.erreur);
        }
    } catch (error) {
        console.error("Erreur lors du retrait de l'agent :", error);
        EmbedMaker(Message.channel.id, "Erreur", "Impossible de retirer l'agent de l'inventaire", client.erreur);
    }

    console.log(`Commande 'invremove' utilisée par ${Message.author.username}\n - ${agentInfo}`);
    Output(`'invremove'`, Message.author.username, Message, `null`, `${agentInfo}`);
};
