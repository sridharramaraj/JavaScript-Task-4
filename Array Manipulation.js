// SECTION 13 – Array Manipulation


let arr = [1,2,3,4,5];

arr.push(6);
console.log("Push:", arr);

arr.pop();
console.log("Pop:", arr);

arr.shift();
console.log("Shift:", arr);

arr.unshift(0);
console.log("Unshift:", arr);

let arrReplace = [1,2,3,40,50,6];

arrReplace.splice(3,2,4,5);

console.log("After Splice:", arrReplace);
