greeter.sayHello();
showaGreeter.sayHi();
(
    function(name) {
        console.log("Hello " + name + "!");
    }
)("Coursera");

// // Closures
// function makeMultiplier(multiplier) {
//     return (
//         function(x) {
//             console.log(x + " x " + multiplier);
//             return multiplier * x;
//         }
//     )
// }

// var doubleAll = makeMultiplier(2);
// console.log(doubleAll(10));

// var names = ["Ash", "Misty", "Brock"];

// for (var name in names) {
//     console.log("Hello, " + names[name]);
// }

// var myObj = {
//     name: "Sean",
//     course: "HTML, CSS, JS",
//     platform: "Coursera"
// };

// for (var prop in myObj) {
//     console.log(prop + ": " + myObj[prop]);
// }

// var array = new Array();
// array[0] = "Sean";
// array[1] = 2;
// array[2] = function(name) {
//     console.log("Hello, " + name);
// }
// array[3] = {
//     course: "HTML, CSS, JS"
// };
// console.log(array);
// array[2](array[0]);
// console.log(array[3].course);

// var names = ["Ash", "Misty", "Brock"];
// console.log(names);

// for (var i = 0; i < names.length; i++) {
//     console.log("Hello, " + names[i]);
// }

// function Circle(radius) {
//     this.radius = radius;
// }
// Circle.prototype.getArea = function() {
//     return Math.PI * Math.pow(this.radius, 2);
// };
// var myCircle = new Circle(10);
// console.log(myCircle);
// console.log(myCircle.getArea());
// var myOtherCircle = new Circle(20);
// console.log(myOtherCircle);
// console.log(myOtherCircle.getArea());
// br();
// var literalCircle = {
//     r: 10,
//     a: function() {
//         return Math.PI * Math.pow(this.r, 2);
//     }
// }
// console.log(literalCircle);
// console.log(literalCircle.r);
// console.log(literalCircle.a());

// function br() {
//     console.log("");
// }

// function test() {
//     console.log(this);
//     this.myname = "Sean";
//     console.log(window.myname);
// }
// test();

// var a = 7;
// var b = a;
// console.log("Initially...");
// display();
// br();

// b = 5;
// console.log("After updating b...");
// display();
// br();

// console.log("Then, for the objects...");
// var c = { x: 7 };
// var d = c;
// objectDisplay();
// br();

// d.x = 5;
// console.log("And now, after updating d...");
// objectDisplay();

// function display() {
//     console.log("Variable a: " + a);
//     console.log("Variable b: " + b);
// }
// function objectDisplay() {
//     console.log(c);
//     console.log(d);
// }
// function br() {
//     console.log("");
// }

// function multiply(x, y) {
//     return x * y;
// };

// console.log(multiply(5, 2));

// var kc = {
//     name: "Kaiba Corp",
//     product: "Children's Card Games",
//     ceo: {
//         firstname: "Seto",
//         lastname: "Kaiba",
//         favcolor: "Gray"
//     }
// };

// console.log(kc);
// console.log(kc.ceo.firstname);

// // Object Creation
// var company = new Object();
// company.name = "Kaiba Corp";
// company.ceo = new Object();
// company.ceo.firstname = "Seto";
// company.ceo.lastname = "Kaiba";
// company.ceo.favcolor = "Gray";
// company["stock of company"] = 100000000000;

// console.log(company);
// console.log("The CEO of the company is " + company.ceo.firstname + " " + company.ceo.lastname);
// console.log("The company name is " + company["name"]);
// console.log("The stock is currently estimated at $" + company["stock of company"]);

// var greeting = "Hello there."
// console.log(greeting);