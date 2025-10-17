const { EmbedBuilder } = require("discord.js")
const client = require("../index.js")

module.exports = (ChannelId, Titre = undefined, Description = undefined, Couleur = undefined, Image = undefined, URL = undefined) => {
    const targetChannel = client.channels.cache.get(ChannelId)
    
    const EmbedModule = new EmbedBuilder()
        .setTitle(Titre)
        .setDescription(Description)
        .setColor(Couleur)
        .setImage(Image)
        .setURL(URL)

    targetChannel.send({embeds: [EmbedModule]})

};