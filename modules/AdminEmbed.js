const { EmbedBuilder} = require("discord.js")

module.exports = (Message, client, Titre = undefined, Description = undefined, Couleur = undefined, Image = undefined, URL = undefined) => {
    const adminChannel = client.channels.cache.get(adminChannel)
    const EmbedModule = new EmbedBuilder()
        .setTitle(Titre)
        .setDescription(Description)
        .setColor(Couleur)
        .setImage(Image)
        .setURL(URL);

    adminChannel.send({embeds: [EmbedModule]})
};