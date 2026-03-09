// SECTION 7 – Currying


function addCurried(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    };
  };
}

console.log("Curried Add:", addCurried(1)(2)(3));

function multiplyCurried(a) {
  return function(b) {
    return function(c) {
      return a * b * c;
    };
  };
}

console.log("Curried Multiply:", multiplyCurried(2)(3)(4));
