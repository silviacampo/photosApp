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
      
       var localStorage = window.localStorage;
       $rootScope.username = localStorage.getItem("username");
       $rootScope.password = localStorage.getItem("password");
       $rootScope.email = localStorage.getItem("email");
       //https://192.168.2.77/photoalbum
       //http://192.168.2.77:8090/photoalbum
       //http://localhost:8084/Projet1
       $rootScope.rootpath = "https://192.168.2.77/photoalbum";
});


