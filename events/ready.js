const EmbedMaker = require('../modules/MessageEmbedMaker');
const { ActivityType } = require('discord.js');
const fs = require('fs').promises;

module.exports = async (client) => {
    console.log("Démarrage du bot...");

    try {
        // Créer inventory.json si besoin
        if (!(await fileExists(`${process.cwd()}/inventory.json`))) {
            await fs.writeFile(`${process.cwd()}/inventory.json`, '{}');
            console.log('inventory.json créé!');
        } else {
            console.log('inventory.json existe!');
        }

        // Créer restart.txt si besoin
        if (!(await fileExists(`${process.cwd()}/restart.txt`))) {
            await fs.writeFile(`${process.cwd()}/restart.txt`, '0');
            console.log('restart.txt créé!');
        } else {
            console.log('restart.txt existe!');
            const data = await fs.readFile(`${process.cwd()}/restart.txt`, 'utf8');
            const lines = data.split('\n');
            if (lines[0] === '1') {
                const channelId = lines[1];
                const channel = client.channels.cache.get(channelId);
                if (channel) {
                    await EmbedMaker(channelId, 'Bot redémarré!', 'Redémarrage terminé', client.utilitaire);
                    console.log('Message "Redémarrage terminé" envoyé.');
                }
                console.log('restart.txt : réinitialisation');
            } else {
                console.log('restart.txt : premier lancement du bot')
            }
            fs.writeFile(`${process.cwd()}/restart.txt`, '0');
        }
    } catch (error) {
        console.error('Erreur lors de l\'initialisation du bot :', error);
    }
    console.log("Valorant Bot opérationnel");
    EmbedMaker(client.outputChannel, 'Bot démarré!', 'Valorant Bot en ligne...', client.utilitaire);

    console.log('Setting presence...');
    client.user.setPresence({
        activities: [{
            name: 'Valorant',
            type: ActivityType.Playing,
            assets: {
                large_image: 'valorant-ico',
                large_text: 'Playing Valorant'
            }
        }],
        status: 'online'
    });
    console.log(`Logged in as ${client.user.tag}`);

};

async function fileExists(filePath) {
    try {
        await fs.access(filePath);
        return true;
    } catch (error) {
        return false;
    }
}
