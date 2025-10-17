const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {
    
    const args = Message.content.trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command !== client.prefix + 'roles' || args.length !== 1) {
        return EmbedMaker(Message.channel.id, "Erreur de syntaxe", client.prefix + "roles @mention", client.erreur);
    }

    const user = Message.mentions.users.first();
    if (!user) {
        return EmbedMaker(Message.channel.id, "Erreur", "Veuillez mentionner un utilisateur valide.", client.erreur);
    }

    const member = Message.guild.members.cache.get(user.id);
    if (!member) {
        return EmbedMaker(Message.channel.id, "Erreur", "Utilisateur non trouvé sur ce serveur.", client.erreur);
    }

    const roles = member.roles.cache
        .filter(role => role.id !== Message.guild.id) // Exclude @everyone role
        .map(role => role.name)
        .join(", ");

    const AvatarURL = user.displayAvatarURL({ dynamic: true });
    const serverInfoDescription = `
    **Rôles de l'utilisateur:**\n${roles.length ? roles : "Aucun rôle"}
    \n[**Avatar**](${AvatarURL})**:**
    `;

    EmbedMaker(Message.channel.id, `Rôles de ${user.username}`, serverInfoDescription, client.information, AvatarURL);

    console.log(`Commande 'roles' utilisée par ${Message.author.username}, vers ${user.username}`);
    Output(`'roles'`, Message.author.username, Message, user.username);
};
