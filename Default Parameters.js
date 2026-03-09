// SECTION 2 – Default Parameters


// 7
function createEmployee(name, role = "Trainee") {
  console.log("Name:", name, "| Role:", role);
}
createEmployee("Rahul");
createEmployee("Anu", "Developer");

// 8
function calculateDiscount(price, discount = 10) {
  return price - price * discount / 100;
}
console.log("Discount Price:", calculateDiscount(1000));

// 9
function orderFood(item, quantity = 1) {
  console.log("Item:", item, "| Quantity:", quantity);
}
orderFood("Pizza");
orderFood("Burger", 3);
