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
          console.log('online: '  + $rootScope.online)
          if ($rootScope.online == false) {
              navigator.notification.alert(
            'Not internet connection',  // message
            alertDismissed,         // callback
            'Error',            // title
            'OK'                  // buttonName
        );
          }

          function onSuccess(heading) {
              console.log('Heading: ' + heading.magneticHeading);
          };

          function onError(compassError) {
              console.log('Compass error: ' + compassError.code);
          };

          var options = {
              frequency: 3000
          }; // Update every 3 seconds

          //var watchID = navigator.compass.watchHeading(onSuccess, onError, options);
      }

      function alertDismissed() {
          // do something
      }

      document.addEventListener("deviceready", onDeviceReady, true);
     // document.addEventListener("deviceready", function () {
     //     alert("123");
     // }, true);
      
       var localStorage = window.localStorage;
       $rootScope.username = localStorage.getItem("username");
       $rootScope.password = localStorage.getItem("password");
       //$rootScope.email = localStorage.getItem("email");
       //https://192.168.2.77/photoalbum
       //http://192.168.2.77:8090/photoalbum
       //http://localhost:8084/Projet1
       $rootScope.rootpath = "https://192.168.2.77/photoalbum";

 
});


