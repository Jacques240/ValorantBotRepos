const { randomInt } = require('crypto');
const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {
    const ChannelId = Message.channel.id;
    const args = Message.content.trim().split(/ +/);
    const command = args[0].toLowerCase();

    // Nombre de joueurs spécifié dans la commande, par défaut 1
    let numberOfPlayers = parseInt(args[0]) || 1;

    // Récupération des utilisateurs mentionnés dans le message
    const mentionedUsers = Message.mentions.users;

    // Vérification si le nombre de joueurs est valide
    if (mentionedUsers.size > 0) {
        numberOfPlayers = mentionedUsers.size;
    } else if (numberOfPlayers <= 0) {
        return EmbedMaker(ChannelId, "Erreur", `Le nombre de joueurs spécifié (${numberOfPlayers}) n'est pas valide.`, client.erreur);
    }

    if (command !== `${client.prefix}randomgame`) {
        return;
    }

    if (args.length < 2) {
        return EmbedMaker(ChannelId, "Erreur", "Utilisation incorrecte de la commande. Utilisez `!randomgame @mention1 @mention2 ...`.", client.erreur);
    }

    // Liste des maps
    const maps = [
        "Ascent",
        "Bind",
        "Haven",
        "Split",
        "Icebox",
        "Fracture",
        "Abyss",
        "Lotus",
        "Pearl",
        "Sunset",
        "Breeze"
        // Ajoutez d'autres maps au besoin
    ];

    // Liste des capacités
    const abilities = [
        "infinies",
        "limitées",
        // Ajoutez d'autres capacités au besoin
    ];

    // Liste des équipes disponibles
    const teams = [
        "Attaquants",
        "Défenseurs"
        // Ajoutez d'autres équipes au besoin
    ];

    // Liste des défis
    const challenges = [
        "No armor",
        "Knife only",
        "No comms",
        "No Ults",
        "Only secondary",
        "No abilities"
        // Ajoutez d'autres défis au besoin
    ];

    // Liste des armes principales possibles (exemple)
    const MainWeapons = client.ArmesMainList;

    // Liste des armes secondaires possibles (exemple)
    const SecondaryWeapons = client.ArmesSecondaryList;

    try {
        // Génération aléatoire de la map
        const map = maps[randomInt(0, maps.length)];

        // Génération aléatoire des capacités
        const abilityIndex = randomInt(0, abilities.length);
        const ability = abilities[abilityIndex];

        // Mélange des utilisateurs mentionnés
        const shuffledUsers = Array.from(mentionedUsers.values()).sort(() => Math.random() - 0.5);

        // Répartition des joueurs entre les équipes
        const playerTeams = [];
        shuffledUsers.forEach((user, index) => {
            const team = teams[index % teams.length]; // Alterner entre les équipes
            playerTeams.push({ playerName: user.username, team});
        });

        // Génération aléatoire du défi
        const challenge = challenges[randomInt(0, challenges.length)];

        // Construction du message Embed principal pour la partie
        let mainEmbedDescription = `**Map** : ${map}\n\n`;
        mainEmbedDescription += `**Capacités** : ${ability}\n`;
        mainEmbedDescription += `**Défi** : ${challenge}\n\n`;

        // Affichage des joueurs par équipe dans le message principal
        teams.forEach(team => {
            mainEmbedDescription += `**${team}** :\n`;
            const teamPlayers = playerTeams.filter(player => player.team === team);
            const teamPlayersList = teamPlayers.map(player => `• ${player.playerName}`).join('\n');
            mainEmbedDescription += `${teamPlayersList}\n\n`;
        });

        // Envoi du message Embed principal
        EmbedMaker(ChannelId, `Paramètres de jeu pour ${numberOfPlayers} joueur(s)`, mainEmbedDescription, client.annonce);

        // Affichage de la répartition des joueurs dans la console
        const playerTeamsSummary = playerTeams.map(player => `${player.playerName} : ${player.team}`).join('\n');
        console.log(`Commande 'randomgame' utilisée par ${Message.author.username}\n - Map: ${map}\n - Capacités: ${ability}\n - Répartition des joueurs: \n${playerTeamsSummary}\n - Défi: ${challenge}`);

        // Output vers un système externe
        Output(`'randomgame'`, Message.author.username, Message, `null`, `Map: ${map}, Capacités: ${ability}, Répartition des joueurs: \n${playerTeamsSummary}, Défi: ${challenge}`);
    } catch (error) {
        console.error("Erreur lors de l'exécution de la commande 'randomgame':", error);
        EmbedMaker(ChannelId, "Erreur", "Une erreur est survenue lors de la génération aléatoire des paramètres de jeu.", client.erreur);
    }
};

// Fonction pour choisir aléatoirement un élément d'une liste
function getRandomElement(listElement) {
    return listElement[randomInt(0, listElement.length)];
}
