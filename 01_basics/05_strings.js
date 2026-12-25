// String Interpolation
const name = "Sonia" // behind the scenes, it is invoking the object
let adjective = "Smart"

console.log(`${name} is ${adjective}`);

// how to declare string? using new constructor
const oldName = "Sunaina" ;
// const oldName = new String('Sunaina');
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


// Why You Should Avoid new String()

// Using the new String() constructor actually creates an object, which causes subtle bugs:
// • typeof changes: typeof "hello" is "string", whereas typeof new String("hello") is "object".
// • Equality checks break: new String("hi") === new String("hi") evaluates to false because they are two separate object references in memory.
// • Truthiness traps: An empty object new String("") is truthy in an if statement, whereas an empty primitive "" is falsy.


// console.log(oldName.__proto__); // {}
// console.log(oldName[5]); // n
// console.log(oldName.length); // 7
// console.log(oldName.toUpperCase()); // SUNAINA
console.log(oldName.charAt(4)); // i
console.log(oldName.indexOf("n")); // 2

// .substr(start, length) DEPRECATED
// substr() is deprecated because its second parameter (length) is inconsistent with substring() and slice(), 
// and its negative-index behavior historically varied across browsers.

// returns the part of string from start index to end index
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
console.log(url.includes('sonia'));

const sentence = "I have a dream of becoming someone new."
console.log(sentence.split(" ", 3)); // creates array

// .at(index) - returns character at that particular index
// .charAt(index) - same

// In JavaScript, the primary difference between at() and charAt() is that 
// at() supports negative indexing to count backward from the end of a string, while charAt() only accepts non-negative indices.

// .concat() - combines 2 or more strings and returnd a new string
// .endsWith() - determines whether a string ends with the characters of the string searchstring
// .indexOf() - Returns the index within this string of the first occurrence of searchValue, or -1 if not found
// .lastIndexOf() - returns the index within the string of the last occurrence of search value or -1 if not found

console.log(oldName.indexOf("f")); // -1
console.log(oldName.lastIndexOf("na")); // 5

// .isWellFormed() - returns true if this string does not contain any lone surrogates, false otherwise
// .toWellFormed() - returns a string where all lone surrogates of this string are replaced with the Unicode replacement character U+FFFD

// Splitting a Name or Password in Code (JavaScript .slice())

// • The Scenario: You are building a Node.js backend that generates a 5-character invite code or username prefix from a user's display name, such as "Alex🔥".
// • What goes wrong: In JavaScript, "Alex🔥".length is actually 6, not 5 (A = 1, l = 2, e = 3, x = 4, 🔥 = 5 & 6). If you run "Alex🔥".slice(0, 5), JavaScript slices straight through the fire emoji.
// • The Result: You get "Alex" plus the first half of 🔥 ("\uD83D"). If you later try to pass that broken string into encodeURIComponent() to create a profile URL, JavaScript throws a URIError: URI malformed crash.

// How Developers Fix It in Practice

// Instead of slicing strings by raw index (which splits pairs apart), modern JavaScript uses methods that respect full characters:
// • Safe Slicing: Convert the string to an array of full characters first using Array.from("Alex🔥").slice(0, 5).join("") (which safely yields "Alex🔥" or "Alex" depending on the target length without splitting the emoji).
// • Automatic Cleanup: Before sending user text to an API or database, call userInput.toWellFormed(), which automatically replaces any broken lone halves with the standard safe replacement character (``).

// .match() - used to match regexp against a string
const paragraph = "The quick brown fox jumps over the lazy dog. It barked.";
const regex = /[A-P]/g; // ["I"]
const found = paragraph.match(regex);

console.log(found); // Expected output: Array ["T", "I"]

// .matchAll() - confused abt this one!

// .padEnd() - pads (fills the spaces) the current string from the end
// .padStart() - pads the current string from the start

console.log(oldName.padEnd(12, "*")); // Sunaina*****

const fullNumber = "827354653205654" // this has to be string so that slice could work!
const last4Digits = fullNumber.slice(-4); // String Methods
const maskedNumber = last4Digits.padStart(fullNumber.length, '*');
console.log(maskedNumber);

const msg = "Happy! "
console.log(`I feel ${msg.repeat(3)}now.`);

console.log(url.replace('%20','-'))
// importance of /\bcat\b/ (first occurence) /\bcat\b/g (every occurence)
// Matching whole words only: Wrapping a word like /\bcat\b/ ensures you match 
// "cat" in "The cat sat", while ignoring "cat" inside "scatter" or "caterpillar"

console.log(paragraph.replaceAll(/\bis\b/g, "was"));
// Expected output: "This dog's name was just Dog! Yes, that was the name."
// What happens if i dont use g in replaceAll
// TypeError: String.prototype.replaceAll called with a non-global RegExp argument
console.log(oldName.length);

// .search() - search for a match between regexp and the calling string
// .slice() - extracts a section of the string without modifying the original string
// .split() - returns an array of string

console.log(paragraph.slice(-10, -5)); // set of characters - new string
console.log(paragraph.split(" ")); // new array

// .startsWith(string, position) - returns boolean, no regex allowed
// .substring(start index, end index) - returns new string
// .toLocaleLowerCase()
// .toLocaleUpperCase()

const stringObj = new String("foo");

console.log(stringObj); // String { "foo" }
console.log(stringObj.toString()); // "foo"

const now = new Date("2026-12-25T00:00:00Z");

console.log(now.toString()); // "Fri Dec 25 2026 05:30:00 GMT+0530..." (String)
console.log(now.valueOf());  // 1798156800000 (Number - milliseconds since 1970)

// .toString() - converts an object into human-readable text
// .valueOf() - extracts the underlying primitive value of an object

// [Symbol.iterator]() - ?