let score = undefined;
// console.log(typeof score);
// console.log(typeof (score)); // two ways of writing typeof - it is getting a method to find the type of

// conversions with constrictors

let stringInNumber = Number(score)
// console.log( stringInNumber, typeof stringInNumber); // NaN  type but datatype is number

// "33" => 33
// "33abc" => NaN
// null => 0
// undefined => NaN
// true => 1 false => 0

//Truthy and Falsy values - 0, 0.0, 0x0, 0n (bigInt), -0, "" , false, undefined, NaN, null, document.all (object - maybe bcz it is directed to null in browser)

// console.log(Boolean(document.all));
// - Normally, JavaScript objects are truthy.
// - But document.all is a historical exception.
// - It has a special internal behavior called IsHTMLDDA, which makes it behave like undefined in certain operations.

// console.log(Boolean(document.all));       // false
// console.log(typeof document.all);         // "undefined"
// console.log(document.all == null);        // true
// console.log(document.all === undefined);  // false

// **********OPERATIONS**********

// + - * **(power 2**3) / %(remainder)
// concatination

// console.log("2" + 1);
// console.log(1 + "2");

// console.log(3+4*5%3); //bodmas

console.log(+true) // 1
// console.log(true+) //error
console.log(+"") // 0


// postfix, prefix

// --x will increment first then use value
// ++x first use value then increment



