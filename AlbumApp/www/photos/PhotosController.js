albumsApp.controller('PhotosController', function ($scope, $rootScope, $routeParams) {
    $scope.album = [];
    $scope.rootpath = $rootScope.rootpath;
    $scope.pageClass = 'page-detail';
    //sharedDataEventHub.onChangeData($scope, function(data) {
    //$scope.Albums = data;
    //});
    $scope.Albums = $rootScope.Albums;
    //$scope.isObjectFit = Modernizr.objectfit;
    init();


    function init() {
        var id = $routeParams.albumId;
        var selalbum = jQuery.grep($scope.Albums, function (album) {
            return album.id == id;
        });
        $scope.album = selalbum[0];
    }
});

//albumsApp.directive('afterRepeat', function () {
//    return function (scope, element, attrs) {
//        if (!Modernizr.objectfit) {
//            var $container = element,
//                    img = $container.find('img');
//                if (img) {
//                    img
//                      .removeClass('contain-img')
//                      .addClass('not-contain-img');
//                }

//        }
//    };
//}

//);
