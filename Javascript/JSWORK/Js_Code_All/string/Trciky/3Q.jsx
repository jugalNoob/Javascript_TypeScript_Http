11. trim() Doesn't Modify Original
let str = "  jugal  ";

str.trim();

console.log(str);

Output:

"  jugal  "

Need:

str = str.trim();
12. repeat()
console.log("Hi".repeat(3));

Output:

HiHiHi
13. padStart()
console.log("5".padStart(4, "0"));

Output:

0005

Common for OTPs and IDs.

14. slice() Negative Index
let str = "jugal";

console.log(str.slice(-2));

Output:

al

Starts from the end.

15. substring() vs slice()
let str = "jugal";

console.log(str.slice(-2));
console.log(str.substring(-2));

Output:

al
jugal

substring() converts negative values to 0.

16. Most Famous Interview Question
console.log("b" + "a" + +"a" + "a");

Output:

baNaNa

Why?

+"a" // NaN

So:

"b" + "a" + NaN + "a"

becomes:

"baNaNa"
17. Palindrome
let str = "madam";

console.log(
  str === str.split("").reverse().join("")
);

Output:

true
18. Count Characters
let str = "jugal";

let count = {};

for (let ch of str) {
  count[ch] = (count[ch] || 0) + 1;
}

console.log(count);

Output:

{
  j: 1,
  u: 1,
  g: 1,
  a: 1,
  l: 1
}
19. Remove Duplicates
let str = "aabbccdd";

console.log([...new Set(str)].join(""));

Output:

abcd
20. Anagram Check (Interview Favorite)
function isAnagram(a, b) {
  return a.split("").sort().join("") ===
         b.split("").sort().join("");
}

console.log(
  isAnagram("listen", "silent")
);

Output:

true
Senior-Level Tricky Question
console.log("5" + 1 - 1);

Step by step:

"5" + 1  // "51"
"51" - 1 // 50

Output:

50

These topics are frequently asked:

Reverse string
Palindrome
Anagram
Character frequency
Longest substring without repeating characters
String compression
Remove duplicates
Type coercion tricks ("5"+1, +"a", baNaNa)
Unicode/emoji handling
slice vs substring
trim, padStart, includes, startsWith, endsWith

Mastering these covers most JavaScript string interview questions from beginner to senior levels.