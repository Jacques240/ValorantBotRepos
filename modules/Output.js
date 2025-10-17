const client = require("../index.js");

module.exports = (commande, auteur, Message, cible = 'null', resultat = 'null') => {
    const outputChannel = client.channels.cache.get(client.outputChannel);
    outputChannel.send(`**Commande** : ${commande}\n**Auteur** : ${auteur}\n**Channel** : ${Message.channel.name}\n**Cible** : ${cible}\n**Résultat** : ${resultat}\n>>>`);
};
