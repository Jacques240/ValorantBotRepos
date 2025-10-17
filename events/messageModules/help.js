const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {
    const ChannelId = Message.channel.id;

    const args = Message.content.trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command !== `${client.prefix}help` || args.length > 0) {
        return EmbedMaker(ChannelId, "Erreur de syntaxe", `${client.prefix}help`, 16577000);
    }

    const commands = [
        { name: "avatar (<@mention>)", description: "Affiche l'avatar de l'utilisateur ou un utilisateur mentionné." },
        { name: "coinflip", description: "Lance une pièce (pile ou face) et affiche le résultat." },
        { name: "getinfo (<@mention>)", description: "Récupère des informations spécifiques sur l'utilisateur ou un utilisateur mentionné." },
        { name: "getinv", description: "Récupère l'inventaire de l'utilisateur ou un utilisateur mentionné." },
        { name: "help", description: "Affiche des informations sur toutes les commandes disponibles." },
        { name: "invadd <agent>", description: "Ajoute un agent à l'inventaire." },
        { name: "invremove <agent>", description: "Supprime un agent de l'inventaire." },
        { name: "invreset", description: "Réinitialise l'inventaire." },
        { name: "main <@role>", description: "Modifie le main Valorant de l'utilisateur." },
        { name: "members", description: "Affiche le nombre de membres et de bots sur le serveur." },
        { name: "nick <pseudo>", description: "Modifie le pseudo de l'utilisateur sur le serveur." },
        { name: "?prefix", description: "Affiche le préfixe des commande du bot sur le serveur." },
        { name: "queuedecide", description: "Choisis un mode de jeu auquel jouer." },
        { name: "randomgameprofile <@mention> <@mention>...", description: "Génère une partie personnalisée avec des réglages au hasard." },
        { name: "report <@mention> <accusation>", description: "Permet aux utilisateurs de signaler un problème ou un abus d'un membre mentionné." },
        { name: "resetnick", description: "Réinitialise le pseudo de l'utilisateur." },
        { name: "roleinfo <@mention>", description: "Affiche les membres possédant le rôle mentionné." },
        { name: "roles <@mention>", description: "Affiche la liste des rôles d'un membres." },
        { name: "serverinfo", description: "Affiche les informations du serveur." },
        { name: "serverinvite", description: "Génère l'invitation permanente du serveur." },
        { name: "suggest <suggestion>", description: "Permet aux utilisateurs de soumettre des suggestions." },
        { name: "unlockall", description: "Débloque tout les agents dans l'inventaire." },
        { name: "uptime", description: "Affiche depuis combien de temps le bot est en ligne." },
    ];

    const commandsAdmin = [
        { name: "clear <nombre>", description: "Supprime un nombre spcifié de messages dans le canal." },
        { name: "setprefix <prefix>", description: "Définit le préfixe de commande du bot sur le serveur." },
        { name: "restart", description: "Redémarre le Bot." },
    ];

    let helpMessage = "\n💻  • **Commandes Utilisateurs •  💻**\n\n";
    commands.forEach(cmd => {
        helpMessage += `► **${cmd.name}** :\n${cmd.description}\n\n`;
    });

    helpMessage += '\n🛑  • **Commandes Admin •  🛑**\n\n'
    commandsAdmin.forEach(cmd => {
        helpMessage += `► **${cmd.name}** :\n${cmd.description}\n\n`
    });

    helpMessage += '\nLes commandes doivent être précédées du prefix actuel relatif aux commandes'

    EmbedMaker(ChannelId, "Liste des commandes disponibles", helpMessage, client.information);

    console.log(`Commande 'help' utilisée par ${Message.author.username}`);
    Output(`'help'`, Message.author.username, Message);
};
