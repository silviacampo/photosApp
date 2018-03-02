albumsApp.factory('albumsFactory', function ($rootScope, $websocket) {
    var factory = {};

    factory.dataStream;

    factory.connect = function (callback) {
        var username = $rootScope.username;
        var password = $rootScope.password;
        var wsrootpath = $rootScope.wsrootpath;
        var rootpath = $rootScope.httprootpath;
        var ip = $rootScope.remoteip;

        $rootScope.rootpath = rootpath.replace("[ip]", ip);

        var path = wsrootpath.replace("[ip]", ip).replace("[username]", username).replace("[password]", password);

        this.dataStream = $websocket(path);

        this.dataStream.onError(function (error) {
            callback(JSON.parse(error.eventPhase));
        });

        this.dataStream.onMessage(function (message) {
            console.log(message);
            callback(JSON.parse(message.data));
            });
    }

    factory.disconnect = function(){
        this.dataStream.close();
}

    factory.getAlbums = function (from, to) {
        var parameters = {
            from: from,
            to: to
        };
        var params = JSON.stringify(parameters);

        this.dataStream.send(params);
    };

    return factory;
});



