// SECTION 12 – Destructuring


let nums = [10,20,30,40];

let [a,b,c,d] = nums;

console.log(a,b,c,d);

let employee = {
  name:"Naveen",
  role:"Developer",
  salary:40000
};

let {name,role,salary} = employee;

console.log(name,role,salary);

let numbers = [5,10,15,20];

let [first,,,last] = numbers;

console.log("First:", first);
console.log("Last:", last);

let nested = [1,2,[3,4]];

let [n1,n2,[n3,n4]] = nested;

console.log(n1,n2,n3,n4);
