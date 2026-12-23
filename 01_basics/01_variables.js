/* Study and Prepare as if you want to build something - for eg "A E-commerce website" */
const accountID = 4343434;
let accountName = "Sonia"
var accountEmail = "sonia07giri"
accountCity = "Agartala"

// js is a safe language - semicoloned language, variables can be declared without mentioning keyword and probably it gets saved in global scope

// const is not mutable !!

accountEmail="giri@gmail.com"
accountName ="sunaina"
accountCity="bengaluru"

// Always prefer let bcz that is block scoped whereas var is functional scoped and leaks out of blocks into the entire enclosing function

console.log(accountName);

console.table([accountID, accountEmail, accountName, accountCity]); //table accept one main argument which can be either array/object
console.table({accountID, accountEmail, accountName, accountCity});