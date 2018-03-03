var albumsApp = angular.module('albumsApp', ['ngRoute', 'ngAnimate', 'ngWebSocket']);

albumsApp.run(function ($window, $rootScope) {
    $rootScope.online = navigator.onLine;
    $window.addEventListener("offline", function () {
        $rootScope.$apply(function () {
            $rootScope.online = false;
        });
    }, false);
    $window.addEventListener("online", function () {
        $rootScope.$apply(function () {
            $rootScope.online = true;
        });
    }, false);

    $rootScope.deviceReady = false;
    console.log("deviceReady:" +$rootScope.deviceReady);

    function onDeviceReady() {
        if ($rootScope.online === false) {
            navigator.notification.alert(
          'Not internet connection',  // message
          alertDismissed,         // callback
          'Error',            // title
          'OK'                  // buttonName
      );
        }
        $rootScope.$apply(function () {
            $rootScope.deviceReady = true;
            console.log("deviceReady:" +$rootScope.deviceReady);
        });
    }
    function alertDismissed() {
        if (navigator.app) {
            navigator.app.exitApp();
        }
        else if (navigator.device) {
            navigator.device.exitApp();
        }
        else {
            window.close();
        }
    }

    document.addEventListener("deviceready", onDeviceReady, true);

    var localStorage = window.localStorage;

    $rootScope.username = localStorage.getItem("username");
    $rootScope.password = localStorage.getItem("password");
    $rootScope.httprootpath = "https://[ip]/photoalbum";
    $rootScope.wsrootpath = "wss://[ip]/wsphotoalbum/wsAlbums?u=[username]&p=[password]";
    $rootScope.ip = "albums.silviacampo.com";



});


