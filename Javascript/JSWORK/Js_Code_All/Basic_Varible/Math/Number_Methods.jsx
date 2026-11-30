🔹 4. Number Methods
let num = 123.456;

console.log(num.toString());     // "123.456"
console.log(num.toExponential(2)); // "1.23e+2"
console.log(num.toFixed(2));     // "123.46" (rounds to 2 decimals)
console.log(num.toPrecision(4)); // "123.5" (total digits)
console.log(Number.isInteger(123)); // true
console.log(Number.isFinite(1/0));  // false