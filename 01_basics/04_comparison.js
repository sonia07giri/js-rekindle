// = >= <= > <

console.log("2" > 1); // true
console.log("02" > 1); // true

console.log(null > 0); //false
console.log(null == 0); //false
console.log(null >= 0); //true

// the reason is that an equality check == and comparisons > < >= <= work differently
// comparison convert null to a number, treating it as 0 that's y (3) is true and (1) is false

// == nd === 
// === strict check, checks both datatype and value

//bcz of this type coercion, typescript came into picture