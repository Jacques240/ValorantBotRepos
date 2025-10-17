const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {

    const uptime = process.uptime();

    const months = Math.floor(uptime / (3600 * 24 * 30));
    const days = Math.floor((uptime % (3600 * 24 * 30)) / (3600 * 24));
    const hours = Math.floor((uptime % (3600 * 24)) / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    const seconds = Math.floor(uptime % 60);

    EmbedMaker(Message.channel.id, 'Uptime', `Le bot est en ligne depuis :\n${months} mois,\n${days} jours,\n${hours} heures,\n${minutes} minutes,\n${seconds} secondes.`, client.information);

    console.log(`Commande 'uptime' utilisée par ${Message.author.username}`);
    Output(`'uptime'`, Message.author.username, Message);
};