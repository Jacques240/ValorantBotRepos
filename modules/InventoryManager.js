const fs = require('fs');
const inv = require('../inventory.json');

function ensureDefaultAgents(userId, client) {
    if (!inv[userId] || !inv[userId].inventory) {
        console.log(`Initialisation de l'inventaire pour l'utilisateur ${userId}`);
        inv[userId] = { inventory: [...client.AgentsDeBase] };
        saveInventory();
    } else {
        console.log(`L'utilisateur ${userId} a déjà un inventaire`);
    }
}

function saveInventory() {
    fs.writeFile(`${process.cwd()}/inventory.json`, JSON.stringify(inv, null, 4), (err) => {
        if (err) {
            console.log(`Erreur lors de la sauvegarde des données de l'inventaire\n` + err);
        }
    });
}

module.exports = {
    ensureDefaultAgents,
    saveInventory
}