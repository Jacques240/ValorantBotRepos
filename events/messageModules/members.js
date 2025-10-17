const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {

    const ChannelId = Message.channel.id;

    try {
        let roleID = '1255184474992545802';

        const role = Message.guild.roles.cache.get(roleID);
        if (!role) {
            throw new Error(`Le rôle avec l'ID ${roleID} n'existe pas sur ce serveur.`);
        }
        const roleCount = role.members.size;
        const membres = Message.guild.memberCount;
        const personnes = membres - roleCount;

        require('../../modules/MessageEmbedMaker.js')(Message, ChannelId, membres + ' membres sur le serveur', personnes + ' personnes\n' + roleCount + ' bots', client.information);

    } catch (error) {
        console.error('Erreur:', error.message);
        return require('../../modules/MessageEmbedMaker.js')(Message, ChannelId, "Erreur lors de la récupération des informations de membres", client.prefix + "members", client.erreur);
    }

    console.log(`Commande 'members' utilisée par ${Message.author.username}`);
    Output(`'members'`, Message.author.username, Message);
};
