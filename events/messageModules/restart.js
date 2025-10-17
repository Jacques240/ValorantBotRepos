const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');
const fs = require('fs').promises;

module.exports = async (Message, client) => {
    const channelId = Message.channel.id;
        
    // Envoyer le message "Redémarrage en cours..."
    await EmbedMaker(channelId, 'Redémarrage du Bot', 'Redémarrage en cours...', client.utilitaire);

    console.log(`Commande 'restart' utilisée par ${Message.author.username}\n - redémarrage en cours...`);
    Output(`'restart'`, Message.author.username, Message, `null`, `null`);

    try {
        // Mettre à jour restart.txt
        await fs.writeFile(`${process.cwd()}/restart.txt`, `1\n${channelId}`);
        console.log('restart.txt a été mis à jour pour le redémarrage');

        // Attendre un court délai pour s'assurer que le message est envoyé
        await new Promise(resolve => setTimeout(resolve, 10));

        // Quitter le processus
        process.exit();
    } catch (error) {
        console.error('Erreur lors de l\'exécution de la commande restart :', error);
    }
};
