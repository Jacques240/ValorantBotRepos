const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {

    const server = Message.guild;

    if (!server) {
        return EmbedMaker(Message.channel.id, "Erreur", "Impossible de récupérer les informations du serveur.", client.erreur);
    }

    let serverOwner;
    try {
        serverOwner = await server.fetchOwner();
    } catch (error) {
        console.error("Erreur lors de la récupération du propriétaire du serveur :", error);
        return EmbedMaker(Message.channel.id, "Erreur", "Impossible de récupérer le propriétaire du serveur.", client.erreur);
    }

    const serverInfo = {
        name: server.name,
        memberCount: server.memberCount,
        createdAt: server.createdAt.toLocaleDateString('fr-FR', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }),
        region: server.region || "Indisponible",
        owner: serverOwner.user.tag,
        avatar: server.iconURL({dynamic: true})
    };

    const serverInfoDescription = `
    **Nom du serveur:** ${serverInfo.name}
    **Nombre de membres:** ${serverInfo.memberCount}
    **Créé le:** ${serverInfo.createdAt}
    **Région:** ${serverInfo.region}
    **Propriétaire:** ${serverInfo.owner}
    [**Avatar**](${serverInfo.avatar})**:**
    `;

    EmbedMaker(Message.channel.id, "Informations obtenues !", serverInfoDescription, client.reussite, serverInfo.avatar);

    console.log(`Commande 'serverinfo' utilisée par ${Message.author.username}`);
    Output(`'serverinfo'`, Message.author.username, Message);
};
