albumsApp.controller('RootController', function($scope, $rootScope, $timeout, albumsFactory, sharedDataEventHub) {

  $scope.Albums = [];
  $scope.pageClass = 'page-home';
  $scope.chunks = 10;
  $scope.queryfrom = 0;
  $scope.queryto = $scope.chunks;

  $("#morebtn").click(clickMore);

  if ($rootScope.online === true) {
      init();
  }
  else {
      $scope.nointernet = true;
  }


  function init() {
      var username = $rootScope.username;
      var password = $rootScope.password;
      if (!username || !password){
          missingSettings();
      }
      else {
          albumsFactory.connect(function (data) {
              $timeout.cancel($scope.timeout);
              console.log(data);
              if (data.success === "true") {
                  if (data.albums && data.albums.length >0) {
                      $scope.Albums = jQuery.unique($scope.Albums.concat(data.albums));
                      $rootScope.Albums = $scope.Albums;
                  }

              }
              else if (data.error === "wrongCredentials") {
                  missingSettings();
              }
              else {
                  $scope.error = true;
              }
              $scope.ready = true;
          });

          getAlbums();
          $scope.rootpath = $rootScope.rootpath;
      }


  }
  
  function clickMore() {
    $scope.queryfrom = $scope.queryto;
    $scope.queryto += $scope.chunks;
    getAlbums();
  }

  function missingSettings(){
      $rootScope.wrongCredentials = true;
      window.location = "#/settings";
  }

  $scope.$on("$destroy", function () {
      $timeout.cancel($scope.timeout);
      albumsFactory.disconnect();
  });

  function getAlbums() {
      albumsFactory.getAlbums($scope.queryfrom, $scope.queryto);
      $scope.timeout = $timeout(function () {
          if ($scope.ready !== true) {
              $scope.error = true;
              $scope.ready = true;
          }
      }, 30000);
    
  }
});


