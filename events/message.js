module.exports = (client, Message) => {
    if(Message.author.bot) return;
    if(Message.channel.type == "dm") return Message.channel.send("si tu veux me parler, va sur le serveur **Valorant**");

    // HELP COMMAND //----------------------------------------------
    
    //help
    if (Message.content === client.prefix + 'help') {
        require('./messageModules/help.js')(Message, client);
    }




    // USER GAMES COMMANDS //---------------------------------------

    //coinflip
    if (Message.content === client.prefix + 'coinflip') {
        require('./messageModules/coinflip.js')(Message, client);
    }



    
    // USERS INFORMATIONS //----------------------------------------
    
    //nick
    if (Message.content.startsWith(client.prefix + 'nick')) {
        require('./messageModules/nick.js')(Message, client);
    }

    //resetnick
    if (Message.content === client.prefix + 'resetnick') {
        require('./messageModules/resetnick.js')(Message, client);
    }

    //main
    if (Message.content.startsWith(client.prefix + 'main')) {
        require('./messageModules/main.js')(Message, client);
    }

    //avatar
    if (Message.content.startsWith(client.prefix + 'avatar')) {
        require('./messageModules/avatar.js')(Message, client);    
    }

    //getinfo
    if (Message.content.startsWith(client.prefix + 'getinfo')) {
        require('./messageModules/getinfo.js')(Message, client);
    }




    // FEEDBACK COMMANDS //-----------------------------------------

    //suggest
    if (Message.content.startsWith(client.prefix + 'suggest')) {
        require('./messageModules/suggest.js')(Message, client);
    }

    //report
    if (Message.content.startsWith(client.prefix + 'report')) {
        require('./messageModules/report.js')(Message, client);
    }



    
    // BOT UTILITY MANAGER //---------------------------------------

    //uptime
    if (Message.content === client.prefix + 'uptime') {
        require('./messageModules/uptime.js')(Message, client);
    }

    //restart
    if (Message.content === client.prefix + 'restart' && Message.member.permissions.has("ADMINISTRATOR")) {
        require('./messageModules/restart.js')(Message, client);
    }




    // SERVER UTILITY MANAGER //------------------------------------

    //serverinfo
    if (Message.content === client.prefix + 'serverinfo') {
        require('./messageModules/serverinfo.js')(Message, client);
    }

    //members
    if (Message.content === client.prefix + 'members') {
        require('./messageModules/members.js')(Message, client);
    }

    // serverinvite
    if (Message.content === client.prefix + 'serverinvite') {
        require('./messageModules/serverinvite.js')(Message, client);
    }

    //role
    if (Message.content.startsWith(client.prefix + 'roles')) {
        require('./messageModules/roles.js')(Message, client);
    }
        
    //roleinfo
    if (Message.content.startsWith(client.prefix + 'roleinfo')) {
        require('./messageModules/roleinfo.js')(Message, client);
    }
    
    //prefix
    if (Message.content === '?prefix') {
        require('./messageModules/prefix.js')(Message, client);
    }




    // INVENTORY MANAGER //-----------------------------------------

    //invadd
    if (Message.content.startsWith(client.prefix + 'invadd')) {
        require('./messageModules/invadd.js')(Message, client);
    }

    //invremove
    if (Message.content.startsWith(client.prefix + 'invremove')) {
        require('./messageModules/invremove.js')(Message, client);
    }
    
    //invreset
    if (Message.content === client.prefix + 'invreset') {
        require('./messageModules/invreset.js')(Message, client);
    }

    //getinv
    if (Message.content.startsWith(client.prefix + 'getinv')) {
        require('./messageModules/getinv.js')(Message, client);
    }

    //unlockall
    if (Message.content.startsWith(client.prefix + 'unlockall')) {
        require('./messageModules/unlockall.js')(Message, client);
    }




    // NEW GAME MANAGER //------------------------------------------

    //queuedecide
    if (Message.content === client.prefix + 'queuedecide') {
        require('./messageModules/queuedecide.js')(Message, client);
    }

    //randomgameprofile
    if (Message.content.startsWith(client.prefix + 'randomgameprofile')) {
        require('./messageModules/randomgameprofile.js')(Message, client);
    }

    //randomgame
    if (Message.content.startsWith(client.prefix + 'randomgame')) {
        require('./messageModules/randomgame.js')(Message, client);
    }

    //randomprofile
    if (Message.content === client.prefix + 'randomprofile') {
        require('./messageModules/randomprofile.js')(Message, client);
    }




    // ADMIN COMMANDS //--------------------------------------------

    //setprefix
    if (Message.content.startsWith(client.prefix + 'setprefix') && Message.member.permissions.has("ADMINISTRATOR")) {
        require('./messageModules/setprefix.js')(Message, client);
    }

    //clear
    if (Message.content.startsWith(client.prefix + 'clear') && Message.member.permissions.has("ADMINISTRATOR")) {
        require('./messageModules/clear.js')(Message, client);
    }

};