Important correction

You wrote:

65 to 96 toUpper and toLower is 97 , 122

The correct ranges are:

Uppercase letters: A → Z = 65–90
Lowercase letters: a → z = 97–122

The numbers 91–96 are not letters. They are special characters:

console.log(String.fromCharCode(91)); // [
console.log(String.fromCharCode(92)); // \
console.log(String.fromCharCode(93)); // ]
console.log(String.fromCharCode(94)); // ^
console.log(String.fromCharCode(95)); // _
console.log(String.fromCharCode(96)); // `
Reverse: Code to Character

Use String.fromCharCode().

console.log(String.fromCharCode(65)); // A
console.log(String.fromCharCode(90)); // Z
console.log(String.fromCharCode(97)); // a
console.log(String.fromCharCode(122)); // z
Interview Questions
console.log("A".charCodeAt(0));          // 65
console.log("z".charCodeAt(0));          // 122
console.log(String.fromCharCode(97));    // a
console.log(String.fromCharCode(65));    // A

These methods are commonly used in DSA and JavaScript interviews for problems involving character comparisons, case conversion, ciphers, and string manipulation.