albumsApp.controller('RootController', function($scope, $rootScope, $timeout, albumsFactory, sharedDataEventHub) {

  $scope.Albums = [];
  $scope.pageClass = 'page-home';
  $scope.chunks = 10;
  $scope.queryfrom = 0;
  $scope.queryto = $scope.chunks;

  $("#morebtn").click(clickMore);

  $rootScope.$watch('deviceReady', function (newVal) {
      if (newVal) {
          if ($rootScope.online === true) {
              var username = $rootScope.username;
              var password = $rootScope.password;
              if (!username || !password) {
                  missingSettings();
              }
              else {
                  if ($rootScope.refresh) {
                      if (albumsFactory.isConnected()) {
                          removeConnection();
                      }
                      getConnection();
                      getAlbums();
                      $rootScope.refresh = false;
                  }
                  else {
                      if (!albumsFactory.isConnected()) {
                          getConnection();
                          getAlbums();
                      }
                      else {
                          $scope.Albums = $rootScope.Albums;
                          $scope.ready = true;
                      }
                  }                  
                  $scope.rootpath = $rootScope.rootpath;
              }
          }
          else {
              $scope.nointernet = true;
          }
      }
  });
  
  function clickMore() {
    $scope.queryfrom = $scope.queryto;
    $scope.queryto += $scope.chunks;
    getAlbums();
  }

  $scope.clickRefresh = function () {
      console.log("clickRefresh");
      $scope.Albums = [];
      $scope.queryfrom = 0;
      $scope.queryto = $scope.chunks;
      getAlbums();
      $scope.refresh = false;
  }

  function missingSettings(){
      $rootScope.wrongCredentials = true;
      window.location = "#/settings";
  }

  $scope.$on("$destroy", function () {
      $timeout.cancel($scope.timeout);
  });

  function getAlbums() {
      albumsFactory.getAlbums($scope.queryfrom, $scope.queryto);
      //$scope.ready = false;
      $scope.timeout = $timeout(function () {
          if ($scope.ready !== true) {
              $scope.error = true;
              $scope.ready = true;
          }
      }, 30000);
    
  }

  function getConnection() {
      albumsFactory.connect(function (data) {
          $timeout.cancel($scope.timeout);
          if (data.success === "true") {
              $rootScope.wrongCredentials = false;
              if (data.albums && data.albums.length > 0) {
                  $scope.Albums = jQuery.unique($scope.Albums.concat(data.albums));
                  $rootScope.Albums = $scope.Albums;
              }

          }
          else if (data.error === "wrongCredentials") {
              missingSettings();
          }
          else if (data.refresh === "true") {
              $scope.refresh = true;
          }
          else{
              $scope.error = true;
          }
          $scope.ready = true;
      });
  }

  function removeConnection() {
      albumsFactory.disconnect();
  }

  document.addEventListener("pause", onPause, false);

  function onPause() {
      removeConnection();
  }

  document.addEventListener("resume", onResume, false);

  function onResume() {
      getConnection();
      getAlbums();

  }


});


