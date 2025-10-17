const { randomInt } = require('crypto');
const EmbedMaker = require('../../modules/MessageEmbedMaker.js');
const Output = require('../../modules/Output.js');
const { ensureDefaultAgents } = require('../../modules/InventoryManager.js');
const inv = require('../../inventory.json');

module.exports = async (Message, client) => {
    const ChannelId = Message.channel.id;
    const userId = Message.author.id;
    
    // Assurer que l'utilisateur possède au moins les agents de base
    ensureDefaultAgents(userId, client);
    
    const userInventory = inv[userId].inventory;
    
    // Choisir un agent au hasard dans l'inventaire de l'utilisateur
    const agent = userInventory[randomInt(0, userInventory.length)];
    const armeMain = client.ArmesMainList[randomInt(0, client.ArmesMainList.length)];
    const armeSecondaire = client.ArmesSecondaryList[randomInt(0, client.ArmesSecondaryList.length)];
    
    let UserPing = `${Message.author.username}`;
    
    EmbedMaker(ChannelId, `Contrainte pour ` + UserPing, `**Agent** : ${agent}\n**Arme principale** : ${armeMain}\n**Arme secondaire** : ${armeSecondaire}`, client.avertissement);
    
    console.log(`Commande 'randomprofile' utilisée par ${Message.author.username}\n - ${agent}\n - ${armeMain}\n - ${armeSecondaire}`);
    Output(`'randomprofile'`, Message.author.username, Message, `null`, `${agent}, ${armeMain}, ${armeSecondaire}`);
};
