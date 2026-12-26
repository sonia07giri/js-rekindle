const score = 400;
// console.log(score); // 400
 
const balance = new Number(100) // object
// console.log(balance);

// console.log(balance.toString()); // 100 string
// console.log(balance.toString().length); // 3
// console.log(balance.toFixed(2)); // 100.00

const otherNumber = 234.233343
// console.log(otherNumber.toPrecision(3)); // 234 - if 1234 then answer comes in exponential (returns string)

const hundreds = 10000000
// console.log(hundreds.toLocaleString('en-IN'));

// MAX_VALUE, MIN_VALUE, MAX_SAFE_INTEGER, MIN_SAFE_INTEGER

// *****************   Math    *****************

// console.log(Math); // object , check in console to see more methods
// console.log(Math.abs(-213)); // 213
// console.log(Math.round(-21.3)); // -21
// // ceil top value // floor down value
// // sqrt // pow 
// console.log(Math.max(4,5,534,2)); // min

console.log(Math.random());
console.log((Math.random()*10) + 1); // min is 1 not 0
console.log(Math.floor(Math.random()*10) + 1);

const min = 10
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1)) + min);

// Formula for getting random numbers between a range

