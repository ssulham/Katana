(function (window) {
    var showaGreeter = {};
    showaGreeter.name = "Showa";
    showaGreeter.sayHi = function() {
        console.log("Hi, " + showaGreeter.name);
    }
    window.showaGreeter = showaGreeter;
}) (window);

// var name = "Showa";
// function hi() {
//     console.log("Hi, " + this.name)
// }