const fs = require('fs').promises;
const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');

module.exports = async (Message, client) => {

    const args = Message.content.trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command !== client.prefix + 'setprefix' || args.length !== 1) {
        return EmbedMaker(Message.channel.id, "Erreur de syntaxe", `${client.prefix}setprefix <nouveau préfixe>`, client.avertissement);
    }

    const newPrefix = args[0];

    EmbedMaker(Message.channel.id, "Préfixe mis à jour", `Le préfixe des commandes a été changé en \`${newPrefix}\`.`, client.annonce);

    console.log(`Commande 'setprefix' utilisée par ${Message.author.username}`);
    Output(`'setprefix'`, Message.author.username, Message, `${client.prefix}`, `${newPrefix}`);

    changePrefix(client, newPrefix);
};

async function changePrefix(client, changeprefix) {
    client.prefix = changeprefix;
    await fs.writeFile(`${process.cwd()}/localPrefix.txt`, `${changeprefix}`)
};