albumsApp.controller('PhotosController', function ($scope, $rootScope, $routeParams) {
    $scope.album = [];
    $scope.rootpath = $rootScope.rootpath;
    $scope.pageClass = 'page-detail';

    $scope.Albums = $rootScope.Albums;
    $scope.isObjectFit = Modernizr.objectfit;
    init();


    function init() {
        var id = $routeParams.albumId;
        var selalbum = jQuery.grep($scope.Albums, function (album) {
            return album.id == id;
        });
        $scope.album = selalbum[0];
    }
});



albumsApp.directive('afterRepeat', function () {
    return function (scope, element, attrs) {
        if (!Modernizr.objectfit) {
            var $container = element,
                    img = $container.find('img');
            img.on('load', function () {
               // console.log('load:' + img[0].src);
                var imgUrl = img[0].src;
                if (img) {
                    img
                      .removeClass('contain-img')
                      .addClass('hidden-contain-img');
                }
                if (imgUrl) {
                    $container
                      .css('backgroundImage', 'url(' + imgUrl + ')')
                      .addClass('bg-contain-img');
                }
            });
        }
    };
}

);
