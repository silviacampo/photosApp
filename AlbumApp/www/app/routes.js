albumsApp.config(['$routeProvider',
     function($routeProvider) {
        $routeProvider
       .when('/',
        {
            controller: 'RootController',
            templateUrl: 'albums/RootControllerView.html'

        })
       .when('/album/:albumId',
        {
            controller: 'PhotosController',
            templateUrl: 'photos/PhotosControllerView.html'

        })
        .when('/settings',
        {
            controller: 'SettingsController',
            templateUrl: 'settings/SettingsControllerView.html'

        })
        .otherwise({ redirectTo: '/'});
     }]);



