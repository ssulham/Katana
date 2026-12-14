(function (window) {
    var greeter = {};
    greeter.name = "Sean";
    greeter.sayHello = function() {
        console.log("Hello, " + greeter.name);
    }
    window.greeter = greeter;
})(window);


// var name = "Sean";
// function hello() {
//     console.log("Hello, " + name);
// }