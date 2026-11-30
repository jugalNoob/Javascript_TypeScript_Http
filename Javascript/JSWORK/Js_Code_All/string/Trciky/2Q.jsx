f you're preparing for JavaScript interviews, these are some of the most common tricky string questions.

1. String Is Immutable

let str = "jugal";

str[0] = "K";

console.log(str);
Output
jugal

Why?

Strings are immutable. You cannot change characters directly.

2. Reverse String
let str = "jugal";

console.log(
  str.split("").reverse().join("")
);

Output:

laguj

Interviewers often ask for a version without reverse().

3. Empty String Truthiness

console.log(Boolean(""));
console.log(Boolean(" "));

Output:

false
true

A space " " is not empty.

4. String + Number

console.log("5" + 2);

console.log("5" - 2);

Output:

52
3

+ concatenates, - converts to number.

5. Character Access
let str = "jugal";

console.log(str[100]);
console.log(str.charAt(100));

Output:

undefined
""

Different behavior for out-of-range access.

6. split("") on Empty String
console.log("".split(""));

Output:

[""]

Not [].

7. includes() is Case Sensitive
let str = "Jugal";

console.log(str.includes("j"));

Output:

false

Because J !== j.

8. indexOf() vs search()
let str = "jugal123";

console.log(str.indexOf("123"));
console.log(str.search(/[0-9]/));

Output:

5
5

But search() supports regex.

9. Unicode Length Trick
let str = "😊";

console.log(str.length);

Output:

2

Many emojis occupy 2 UTF-16 code units.

10. Template Literals
let a = 10;

console.log(`Value = ${a}`);

Output:

Value = 10