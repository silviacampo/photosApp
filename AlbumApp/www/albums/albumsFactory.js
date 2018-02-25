albumsApp.factory('albumsFactory', function ($rootScope, $websocket) {
    var factory = {};

    factory.getAlbums = function (from, to, callback) {
        var username = $rootScope.username;
        var password = $rootScope.password;
        var wsrootpath = $rootScope.wsrootpath;
        var isLocal = $rootScope.local;
        var localip = $rootScope.localip;
        var remoteip = $rootScope.remoteip;

        var ip = isLocal? localip : remoteip;

        var parameters = {
            username: username,
            password: password,
            from: from,
            to: to
        };
        var params = JSON.stringify(parameters);

        var dataStream;

        var path = wsrootpath.replace("[ip]", ip);
        console.log(path);
        dataStream = $websocket(path);
        dataStream.send(params);
        var rootpath = $rootScope.httprootpath;
        $rootScope.rootpath = rootpath.replace("[ip]", ip);

        dataStream.onError(function (error) {
            callback(JSON.parse(error.eventPhase));
        });
        dataStream.onMessage(function (message) {
            callback(JSON.parse(message.data));
        });


    };
    return factory;
});



