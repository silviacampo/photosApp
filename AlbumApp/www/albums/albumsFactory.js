albumsApp.factory('albumsFactory', function ($rootScope, $websocket) {
    var factory = {};

    factory.dataStream;

    factory.connect = function (callback) {
        var username = $rootScope.username;
        var password = $rootScope.password;
        var wsrootpath = $rootScope.wsrootpath;
            //var isLocal = $rootScope.local;
            //var localip = $rootScope.localip;
            //var remoteip = $rootScope.remoteip;

        var ip = $rootScope.remoteip;//remoteip; //isLocal? localip :

       var path = wsrootpath.replace("[ip]", ip).replace("[username]", username).replace("[password]", password);
        console.log(path);
        this.dataStream = $websocket(path);

                var rootpath = $rootScope.httprootpath;
        $rootScope.rootpath = rootpath.replace("[ip]", ip);

        this.dataStream.onError(function (error) {
            callback(JSON.parse(error.eventPhase));
            });
        this.dataStream.onMessage(function (message) {
            console.log(message);
            callback(JSON.parse(message.data));
            });
    }

    factory.getAlbums = function (from, to, callback) {
        this.connect(callback);

        var username = $rootScope.username;
        var password = $rootScope.password;

        var parameters = {
            username: username,
            password: password,
            from: from,
            to: to
        };
        var params = JSON.stringify(parameters);

        this.dataStream.send(params);
    };
    return factory;
});



