const { randomInt } = require('crypto');
const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');
const { ensureDefaultAgents } = require('../../modules/InventoryManager.js');
const inv = require('../../inventory.json');

module.exports = async (Message, client) => {
    const ChannelId = Message.channel.id;
    const userId = Message.author.id;
    const args = Message.content.trim().split(/ +/);
    const command = args.shift().toLowerCase();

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

    if (command !== `${client.prefix}randomgameprofile`) {
        return;
    }

    if (args.length < 2) {
        return EmbedMaker(ChannelId, "Erreur", "Utilisation incorrecte de la commande. Utilisez `!randomgameprofile @mention1 @mention2 ...`.", client.erreur);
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
        "Only secondary"
        // Ajoutez d'autres défis au besoin
    ];

    // Liste des armes principales possibles
    const MainWeapons = client.ArmesMainList;

    // Liste des armes secondaires possibles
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
            ensureDefaultAgents(user.id, client);
            const userInventory = inv[user.id].inventory || [];
            if (userInventory.length === 0) {
                console.error(`L'inventaire de l'utilisateur ${user.username} est vide ou non défini.`);
                return EmbedMaker(ChannelId, "Erreur", `L'inventaire de l'utilisateur ${user.username} est vide ou non défini.`, client.erreur);
            }
            const agent = getRandomElement(userInventory);
            const mainWeapon = getRandomElement(MainWeapons); // Sélection aléatoire d'une arme principale
            const secondaryWeapon = getRandomElement(SecondaryWeapons); // Sélection aléatoire d'une arme secondaire
            
            playerTeams.push({ playerUser: user, playerName: user.username, team, agent, mainWeapon, secondaryWeapon });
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
            playerTeams.forEach(player => {
                if (player.team === team) {
                    mainEmbedDescription += `• ${player.playerUser}\n`;
                }
            });
            mainEmbedDescription += "\n";
        });

        // Envoi du message Embed principal
        EmbedMaker(ChannelId, `Paramètres de jeu pour ${numberOfPlayers} joueur(s)`, mainEmbedDescription, client.annonce);

        // Envoi des profils individuels des joueurs
        playerTeams.forEach(player => {
            let playerEmbedDescription = `**Équipe** : ${player.team}\n`;
            playerEmbedDescription += `**Agent** : ${player.agent}\n\n`
            playerEmbedDescription += `**Arme principale** : ${player.mainWeapon}\n`;
            playerEmbedDescription += `**Arme secondaire** : ${player.secondaryWeapon}\n`;

            // Envoi du message Embed individuel pour chaque joueur
            EmbedMaker(ChannelId, `Profil de ${player.playerName}`, playerEmbedDescription, client.information);
        });

        const playerTeamsSummary = playerTeams.map(player => `${player.playerName} : ${player.team}`).join('\n');

        console.log(`Commande 'randomgame' utilisée par ${Message.author.username}\n - Map: ${map}\n - Capacités: ${ability}\n - Répartition des joueurs: \n${playerTeamsSummary}\n - Défi: ${challenge}`);
        Output(`'randomgame'`, Message.author.username, Message, `null`, `Map: ${map}, Capacités: ${ability}, Répartition des joueurs: \n${playerTeamsSummary}, Défi: ${challenge}`);
    } catch (error) {
        console.error("Erreur lors de l'exécution de la commande 'randomgame':", error);
        EmbedMaker(ChannelId, "Erreur", "Une erreur est survenue lors de la génération aléatoire des paramètres de jeu :\n" + error, client.erreur);
    }
};

// Fonction pour choisir aléatoirement une arme parmi la liste des armes
function getRandomElement(listElement) {
    return listElement[randomInt(0, listElement.length)];
}
