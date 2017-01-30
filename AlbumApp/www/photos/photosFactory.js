albumsApp.factory('photosFactory', function(){
    var photos = [
        { name: 'Everyman Walton', address: '85-89 High Street London'},
        { name: 'Ambassador Cinemas', address: 'Peacocks Centre Woking'},
        { name: 'ODEON Kingston', address: 'larence Street Kingston Upon Thames'},
        { name: 'Curzon Richmond', address: '3 Water Lane Richmond'},
        { name: 'ODEON Studio Richmond', address: '6 Red Lion Street Richmond'}
    ];

    var factory = {};
    factory.getPhotos = function(){

        return photos;
    }
    return factory;
});



