const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');
const fs = require('fs').promises;

module.exports = async (Message, client) => {

    const currentPrefix = await fs.readFile(`${process.cwd()}/localPrefix.txt`, 'utf8');
    EmbedMaker(Message.channel.id, "Préfixe actuel", `Le préfixe actuellement utilisé est : \`${currentPrefix}\``, client.utilitaire);

    console.log(`Commande '?prefix' utilisée par ${Message.author.username}`);
    Output(`'prefix'`, Message.author.username, Message, `null`, `${currentPrefix}`);
};