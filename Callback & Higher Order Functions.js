// SECTION 6 – Callback Functions


// 19
function processData(callback) {
  console.log("Processing Data...");
  callback();
}

function done() {
  console.log("Callback Executed");
}

processData(done);

// 20
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function calculate(a, b, operation) {
  return operation(a, b);
}

console.log("Add:", calculate(10, 5, add));
console.log("Subtract:", calculate(10, 5, subtract));

// 21
function calculation(a, b, callback) {
  let result = a + b;
  console.log("Result:", result);
  callback();
}

function taskCompleted() {
  console.log("Task Completed");
}

calculation(5, 3, taskCompleted);

// 22
function showUser(callback) {
  let user = { name: "John", role: "Developer" };
  callback(user);
}

function printUser(user) {
  console.log("User:", user.name, "| Role:", user.role);
}

showUser(printUser);
