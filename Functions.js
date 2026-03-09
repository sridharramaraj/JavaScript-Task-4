 // SECTION 1 – Functions (1–6)


// 1 
function greetUser(name) {
  console.log("Welcome to Stackly, " + name);
}
greetUser("Sridhar");

// 2
function calculateSalary(basic, bonus) {
  return basic + bonus;
}
console.log("Total Salary:", calculateSalary(30000, 5000));

// 3
function checkEvenOdd(num) {
  if (num % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}
console.log(checkEvenOdd(7));

// 4
function findMax(a, b, c) {
  return Math.max(a, b, c);
}
console.log("Largest Number:", findMax(10, 25, 15));

// 5
function calculateGST(price) {
  return price + price * 0.18;
}
console.log("Price with GST:", calculateGST(100));

// 6
function login(username, password) {
  if (username === "admin" && password === "1234") {
    console.log("Login Successful");
  } else {
    console.log("Invalid Credentials");
  }
}
login("admin", "1234");
