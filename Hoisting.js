// SECTION 4 – Hoisting


// 13
console.log(x);
var x = 10;

// 14
// console.log(y); // Error
let y = 20;

// 15
sayHello();

function sayHello() {
  console.log("Hello from Hoisted Function");
}
