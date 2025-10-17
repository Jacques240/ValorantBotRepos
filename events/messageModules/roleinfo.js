const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {
    const args = Message.content.trim().split(/ +/);
    const command = args.shift().toLowerCase();

    const ChannelId = Message.channel.id;

    if (command !== client.prefix + 'roleinfo' || args.length !== 1) {
        return EmbedMaker(ChannelId, "Erreur de syntaxe", client.prefix + "roleinfo @role", client.avertissement);
    }

    const roleMention = args[0];
    const roleID = roleMention.replace(/[<@&>]/g, '');

    const role = Message.guild.roles.cache.get(roleID);

    if (!role) {
        return EmbedMaker(ChannelId, "Le rôle spécifié n'existe pas sur ce serveur.", client.prefix + "roleinfo @role", client.erreur);
    }

    const membersWithRole = role.members.map(member => member.user.tag).join('\n');

    EmbedMaker(ChannelId, `Liste des membres avec le rôle ${role.name} (${role.members.size})`, membersWithRole || 'Aucun membre trouvé avec ce rôle.', client.information);

    console.log(`Commande 'roleinfo' utilisée par ${Message.author.username}`);
    Output(`'roleinfo'`, Message.author.username, Message, role.name);
};
