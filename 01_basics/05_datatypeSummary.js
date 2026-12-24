// primitive (call by value)
// number, string, boolean, null, undefined, symbol(wrapping button into symbol for uniqueness that will be used in all over code), bigint

// dynamically typed 
const score = 100; // number
const scoreValue = 100.3; // number
const isLoggedIn = false; // boolean
const outsideTemp = null; // null
let userEmail; // undefined - can be given value implicitly or explicitly

const id = Symbol("123"); // symbol
const anotherId = Symbol("123"); // symbol

console.log(id === anotherId); // false - symbol is unique

const bigNumber = 34567890123456789012345678901234567890n; // bigint

// primitive types are immutable
let myName = "John";
myName.toUpperCase(); // JOHN
console.log(myName); // John - original value is not changed

// non-primitive / reference type (call by reference) - allocated memory reference
// array, objects, functions

const heroes = ["shaktimaan", "naagraj", "doga"];
let myObj = {
    name: "shaktimaan",
    power: "super strength",
    age: 30
}

const myFunction = function(){
    console.log("hello world");
}

// typeof null - object 

console.log(typeof myFunction); // function which is object fucntion
// all non-primitive types are objects, but not all objects are non-primitive types