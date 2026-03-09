// SECTION 11 – Rest Operator


function sumAll(...numbers) {
  return numbers.reduce((sum,n)=>sum+n,0);
}

console.log("Total Sum:", sumAll(1,2,3,4,5));

function showArgs(first,...rest) {
  console.log("First:", first);
  console.log("Rest:", rest);
}

showArgs(10,20,30,40);

function totalBill(...prices) {
  return prices.reduce((a,b)=>a+b,0);
}

console.log("Total Bill:", totalBill(100,200,300));
