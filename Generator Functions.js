// SECTION 9 – Generators


function* couponGenerator() {
  yield "DISCOUNT10";
  yield "SAVE20";
  yield "OFFER30";
}

let coupons = couponGenerator();

console.log(coupons.next().value);
console.log(coupons.next().value);
console.log(coupons.next().value);

function* motivation() {
  yield "Keep Coding!";
  yield "Never Give Up!";
  yield "Practice Makes Perfect!";
}

let msg = motivation();

console.log(msg.next().value);
console.log(msg.next().value);
console.log(msg.next().value);
