// SECTION 3 – Scope


// 10
var company = "Stackly";

function showCompany() {
  console.log("Company:", company);
}

showCompany();

// 11
if (true) {
  var a = 10;
  let b = 20;
  const c = 30;

  console.log("Inside Block:", a, b, c);
}

console.log("Var Outside Block:", a);

// 12
function testScope() {
  let message = "Hello";
  console.log(message);
}

testScope();
