console.log("running...");

const fs = require('fs').promises;
const { Client, GatewayIntentBits } = require("discord.js");
const client = new Client ({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildPresences,
        GatewayIntentBits.DirectMessages
    ]
});

//FUNCTION
async function fileExists(filePath) {
    try {
        await fs.access(filePath);
        return true;
    } catch (error) {
        return false;
    }
}

async function prefixSetup() {
    if (!(await fileExists(`${process.cwd()}/localPrefix.txt`))) {
        await fs.writeFile(`${process.cwd()}/localPrefix.txt`, '!');
        console.log('localPrefix.txt créé!');
    } else {
        console.log(`localPrefix.txt : ${await fs.readFile(`${process.cwd()}/localPrefix.txt`, 'utf8')}`);
    }
    const prefixFileData = await fs.readFile(`${process.cwd()}/localPrefix.txt`, 'utf8');
    client.prefix = prefixFileData;
}

//VARIABLES

    //PREFIX
prefixSetup();

    //IDs
client.adminChannel = '';
client.outputChannel = '';
client.ServerId = '';
client.suggestChannel = '';

    //COULEURS
client.erreur = 'FF0000' //rouge pur
client.information = '3498DB' //bleu vif
client.reussite = '2ECC71' //vert émeraude
client.annonce = '1ABC9C' //bleu turquoise
client.avertissement = 'F1C40F' //jaune vif
client.utilitaire = '95A5A6' //gris métallique

    //AGENTS DE BASE
client.AgentsDeBase = [
    'Brimstone',
    'Phoenix',
    'Jett',
    'Sage',
    'Sova'
]

    //AGENTS
client.AgentsList = [
    'Brimstone',
    'Phoenix',
    'Sage',
    'Sova',
    'Viper',
    'Cypher',
    'Reyna',
    'Killjoy',
    'Breach',
    'Omen',
    'Jett',
    'Raze',
    'Skye',
    'Yoru',
    'Astra',
    'Kay/o',
    'Chamber',
    'Neon',
    'Fade',
    'Gekko',
    'Deadlock',
    'Iso',
    'Clove'
]

    //ARMES
client.ArmesList = [
    'Classic',
    'Shorty',
    'Frenzy',
    'Ghost',
    'Sheriff',
    'Stinger',
    'Spectre',
    'Bucky',
    'Judge',
    'Bulldog',
    'Guardian',
    'Phantom',
    'Vandal',
    'Marshal',
    'Outlaw',
    'Operator',
    'Ares',
    'Odin',
]

client.ArmesMainList = [
    'Stinger',
    'Spectre',
    'Bucky',
    'Judge',
    'Bulldog',
    'Guardian',
    'Phantom',
    'Vandal',
    'Marshal',
    'Outlaw',
    'Operator',
    'Ares',
    'Odin',
]

client.ArmesSecondaryList = [
    'Classic',
    'Shorty',
    'Frenzy',
    'Ghost',
    'Sheriff',
]

client.on("ready", () => require("./events/ready.js")(client));
client.on("messageCreate", Message => require("./events/message.js")(client, Message));
client.on("messageDelete", Message => require("./events/message_delete.js")(client, Message));

client.login("");

module.exports = client