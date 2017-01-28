albumsApp.controller('PhotosController', function($scope,$rootScope, $routeParams, sharedDataEventHub){
    $scope.album = [];
    $scope.rootpath = $rootScope.rootpath;
    $scope.pageClass = 'page-detail';
        //sharedDataEventHub.onChangeData($scope, function(data) {
    //$scope.Albums = data;
//});
$scope.Albums = $rootScope.Albums;
  

    init();

    function init(){
        var id = $routeParams.albumId;
       var selalbum = jQuery.grep($scope.Albums, function(album) {
    return album.id == id;
});
        $scope.album = selalbum[0]; 
    }    
});


