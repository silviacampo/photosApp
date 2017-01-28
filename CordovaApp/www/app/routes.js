albumsApp.config(['$routeProvider',
     function($routeProvider) {
       //if (window.localStorage.getItem("username")== undefined ||  
       //window.localStorage.getItem("password")== undefined ||  
       //window.localStorage.getItem("email")) go 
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



