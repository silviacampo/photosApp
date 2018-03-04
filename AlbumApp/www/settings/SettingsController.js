albumsApp.controller('SettingsController', function ($scope, $rootScope) {
    $scope.pageClass = 'page-settings';

    $("#savebtn").click(saveCredentials);

    var localStorage = window.localStorage;

    init();

    function init() {
        $scope.username = localStorage.getItem("username") ? localStorage.getItem("username"): '';
        $scope.password = localStorage.getItem("password") ? localStorage.getItem("password") : '';
        //$scope.email = localStorage.getItem("email");
        //$scope.local = localStorage.getItem("localip") ? localStorage.getItem("localip") : false;
        //!$scope.email ||
        $scope.intro = !$scope.username ||
                !$scope.password ||
                 $rootScope.wrongCredentials;
    }
  //  document
  //.querySelector('#localtoggle')
  //.addEventListener('toggle', function () {
  //    if ($scope.local === "true") {
  //        $scope.local = false;
  //    }
  //    else {
  //        $scope.local = true;
  //    }
  //})


    function saveCredentials() {
        localStorage.setItem("username", $scope.username);
        localStorage.setItem("password", $scope.password);
        //localStorage.setItem("email", $scope.email);
        //localStorage.setItem("localip", $scope.local);
        $rootScope.username = $scope.username;
        $rootScope.password = $scope.password;
        //$rootScope.email = $scope.email;
        //$rootScope.local = $scope.local;
        $rootScope.refresh = true;
        window.location = "#/";
    }
});


