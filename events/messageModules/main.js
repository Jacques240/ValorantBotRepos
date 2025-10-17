const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {
    const args = Message.content.trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command !== client.prefix + 'main' || args.length !== 1) {
        return EmbedMaker(Message.channel.id, "Erreur de syntaxe", `${client.prefix}main @role`, client.erreur);
    }

    const roleMention = args[0];
    const roleID = roleMention.replace(/[<@&>]/g, '');

    const newRole = Message.guild.roles.cache.get(roleID);
    if (!newRole || newRole.name.toLowerCase() === 'agents' || newRole.name.toLowerCase() === 'bot' || newRole.name.toLowerCase() === 'valorant bot' || newRole.name.toLowerCase() === 'carl-bot' || newRole.name.toLowerCase() === 'carbon') {
        return EmbedMaker(Message.channel.id, "Erreur", "Vous ne pouvez pas choisir ce rôle.", client.erreur);
    }

    const member = Message.guild.members.cache.get(Message.author.id);
    if (!member) {
        return EmbedMaker(Message.channel.id, "Erreur", "Impossible de trouver vos informations de membre sur ce serveur.", client.erreur);
    }

    const currentMainRoles = member.roles.cache.filter(role => role.name.toLowerCase() !== 'agents' && role.name.toLowerCase() !== 'bot' && role.name.toLowerCase() !== 'valorant bot' && role.name.toLowerCase() !== 'carl-bot' && role.name.toLowerCase() !== 'carbon');

    try {
        if (currentMainRoles.size > 0) {
            await member.roles.remove(currentMainRoles);
        }

        await member.roles.add(newRole);

        EmbedMaker(Message.channel.id, "Rôle principal mis à jour", `${Message.author} a choisi **${newRole.name}** comme main Valorant.`, newRole.color);
    } catch (error) {
        console.error("Erreur lors de la mise à jour du main :", error);
        EmbedMaker(Message.channel.id, "Erreur", "Impossible de mettre à jour votre main.", client.erreur);
    }

    console.log(`Commande 'main' utilisée par ${Message.author.username}\n- ${newRole.name}`);
    Output(`'main'`, Message.author.username, Message, `@${newRole.name}`);
};
