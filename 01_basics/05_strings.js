// String Interpolation
const name = "Sonia" // behind the scenes, it is invoking the object
let adjective = "Smart"

console.log(`${name} is ${adjective}`);

// how to declare string? using new constructor

const oldName = new String('Sunaina'); 
// console.log(oldName); // String {'Sunaina'}
// this will be an object not array and it will have some object properties too
// 0: "S"
// 1: 'u'
// .
// .
// .
// so on..
// length: 7
// [[Prototype]]: String // methods from prototype

// console.log(oldName.__proto__); // {}
// console.log(oldName[5]); // n
// console.log(oldName.length); // 7
// console.log(oldName.toUpperCase()); // SUNAINA
console.log(oldName.charAt(4)); // i
console.log(oldName.indexOf("n")); // 2

// returns the part of strin from start index to end
const newString = oldName.substring(-6,4) //excludes 4th index - seems like 4-0 is the number of characters that will get printed
console.log(newString); // cannot use negative

// extracts a section of string
const anotherString = oldName.slice(-4, -2) //excludes the end point
console.log(anotherString); // negative can be used

// diff b/n         slice(start, end)	                substring(start, end)
// 1. negative argument - 
	// Counts backward from the end of the string       Treats any negative number as 0.
    // (e.g., -2 means length - 2).	
// 2. if start > end -
    //Returns an empty string ("").	                    Swaps the two arguments so start becomes end and vice versa.
// 3. supported types -
    //Works on both Strings and Arrays.	                Works only on Strings.

const newStringOne = "     hi sunaina     "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://hitesh.com/hitesh%20ch"
console.log(url.replace('%20','-'))
 
console.log(url.includes('sonia'));

const sentence = "I have a dream of becoming someone new."
console.log(sentence.split(" ", 3)); // creates array





