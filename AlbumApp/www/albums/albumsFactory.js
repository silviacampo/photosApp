albumsApp.factory('albumsFactory', function($rootScope,$websocket){
    var factory = {};

    factory.getAlbums = function(from,to, callback){
        var username = $rootScope.username;
        var password = $rootScope.password;
        
        // Open a WebSocket connection
        //wss://198.200.123.214/wsphotoalbum/wsAlbums
        //wss://192.168.2.77/wsphotoalbum/wsAlbums
        //ws://192.168.2.77:8090/photoalbum/wsAlbums
        //ws://localhost:8084/Projet1/wsAlbums
        var dataStream = $websocket('wss://192.168.2.77/wsphotoalbum/wsAlbums');
      dataStream.onMessage(function(message) {
        callback(JSON.parse(message.data));
      });
var parameters = {
    username: username,
    password: password,
    from: from,
    to: to
};
var params = JSON.stringify(parameters);
     dataStream.send(params);
      };
    return factory;
});



