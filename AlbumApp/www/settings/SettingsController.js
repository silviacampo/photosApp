albumsApp.controller('SettingsController', function($scope, $rootScope) {
  $scope.pageClass = 'page-settings';

  $("#savebtn").click(saveCredentials);

  var localStorage = window.localStorage;

  init();

  function init() {
    $scope.username = localStorage.getItem("username");
    $scope.password = localStorage.getItem("password");
      //$scope.email = localStorage.getItem("email");
      //!$scope.email ||
    $scope.intro = !$scope.username ||
            !$scope.password ||
             $rootScope.wrongCredentials;
  }
  ;

  function saveCredentials() {
    localStorage.setItem("username", $scope.username);
    localStorage.setItem("password", $scope.password);
    //localStorage.setItem("email", $scope.email);
    $rootScope.username = $scope.username;
    $rootScope.password = $scope.password;
    //$rootScope.email = $scope.email;
    window.location = "#/";
  }
});


