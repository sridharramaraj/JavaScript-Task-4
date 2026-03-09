// SECTION 5 – Function Types


// 16
function namedExample() {
  console.log("Named Function Example");
}
namedExample();

// 17
let multiply = function(a, b) {
  return a * b;
};
console.log("Multiply:", multiply(5, 4));

// 18
let square = (num) => num * num;
console.log("Square:", square(6));
