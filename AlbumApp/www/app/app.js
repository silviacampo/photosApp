var albumsApp = angular.module('albumsApp',['ngRoute', 'ngAnimate','ngWebSocket']);

albumsApp.run(function($window, $rootScope) {
      $rootScope.online = navigator.onLine;
      $window.addEventListener("offline", function() {
        $rootScope.$apply(function() {
          $rootScope.online = false;
        });
      }, false);
      $window.addEventListener("online", function() {
        $rootScope.$apply(function() {
          $rootScope.online = true;
        });
      }, false);
      function onDeviceReady() {
          if ($rootScope.online === false) {
              navigator.notification.alert(
            'Not internet connection',  // message
            alertDismissed,         // callback
            'Error',            // title
            'OK'                  // buttonName
        );
          }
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
       //$rootScope.email = localStorage.getItem("email");
       $rootScope.local = localStorage.getItem("localip") ? localStorage.getItem("localip") : false;

       $rootScope.httprootpath = "https://[ip]/photoalbum";
       $rootScope.wsrootpath = "wss://[ip]/wsphotoalbum/wsAlbums";
       $rootScope.localip = "192.168.2.77";
       $rootScope.remoteip = "198.200.123.214";


 
});


