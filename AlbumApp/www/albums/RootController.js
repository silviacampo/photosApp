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
      getAlbums();
      $scope.rootpath = $rootScope.rootpath;
  }
  
  function clickMore() {
    $scope.queryfrom = $scope.queryto;
    $scope.queryto += $scope.chunks;
    getAlbums();
  }


  $scope.$on("$destroy", function () {
      $timeout.cancel($scope.timeout);
  });

  function getAlbums() {
      albumsFactory.getAlbums($scope.queryfrom, $scope.queryto, function(data) {
          $timeout.cancel($scope.timeout);
          if (data.success === "true"){
              $scope.Albums = jQuery.unique($scope.Albums.concat(data.albums));
              //sharedDataEventHub.changeData($scope.Albums);
              $rootScope.Albums = $scope.Albums;
          }
          else if (data.error === "wrongCredentials")
          {
              $rootScope.wrongCredentials = true;
              window.location = "#/settings";
          }
          else
          {
              $scope.error = true;
          }
          $scope.ready = true;  
      });
      $scope.timeout = $timeout(function () {
          if ($scope.ready !== true) {
              $scope.error = true;
              $scope.ready = true;
          }
      }, 30000);
    
  }
});


