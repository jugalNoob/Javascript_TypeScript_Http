💀 Level 9 — Empty strings and booleans
Q21
console.log(Boolean(""));
console.log(Boolean(" "));
console.log(Boolean("false"));
console.log(Boolean(0));
console.log(Boolean("0"));

console.log(Boolean(""));
console.log(Boolean(" "));
console.log(Boolean("false"));
console.log(Boolean(0));
console.log(Boolean("0"));
1. Boolean("")
Boolean("")
// false

An empty string has no characters, so it is falsy.

"" → EMPTY → false
2. Boolean(" ")
Boolean(" ")
// true

This looks empty, but it actually contains one space character.

" " → 1 character → true

JavaScript only considers the empty string "" falsy.

3. Boolean("false")
Boolean("false")
// true

This is a very important point.

"false" is a string, and it is not empty.

"false"
  ↓
string with characters
  ↓
true

JavaScript does not look at the text and think "false" means false.

Boolean("false") // true
4. Boolean(0)
Boolean(0)
// false

The number 0 is a falsy value.

0 → false
5. Boolean("0")
Boolean("0")
// true

Again, "0" is a string, not the number 0.

0     → number → false
"0"   → string → true
Final result
console.log(Boolean(""));      // false
console.log(Boolean(" "));     // true
console.log(Boolean("false")); // true
console.log(Boolean(0));       // false
console.log(Boolean("0"));     // true
🧠 Most important rule

String:

""      → false
" "     → true
"false" → true
"0"     → true
"hello" → true

Number:

0       → false
1       → true
10      → true
-1      → true

So don't confuse:

0       // number → falsy
"0"     // string → truthy

false   // boolean → falsy
"false" // string → truthy

👉 Almost every non-empty string is truthy, regardless of what text is inside it

Which are true?

Q22
let str = "";

if (str) {
    console.log("YES");
} else {
    console.log("NO");
}

Output?

🔥 Level 10 — Method chaining
Q23
let str = "  JavaScript Developer  ";

let result = str
    .trim() //remove white space 
    .toUpperCase() // then convert into Uppercase 
    .slice(0, 10);// start 0  JavaScript // 0 value is last empt array is exlude 

console.log(result);



Trace each step.

"  JavaScript Developer  "
          ↓
       trim()
          ↓
     toUpperCase()
          ↓
        slice()
          ↓
       RESULT
Q24 — Hard
let str = "hello world hello";

let result = str
    .toUpperCase()
    .replaceAll("HELLO", "HI")
    .split(" ")
    .reverse()
    .join("-");

console.log(result);

Don't run it. Trace every method.

💀 Level 11 — Regex
Q25
let str = "hello123world456";

console.log(str.replace(/[0-9]/g, ""));

What does /[0-9]/g mean?

Q26
let str = "hello123world456";

console.log(str.match(/[0-9]+/g));

Output?

Q27 — Hard
let str = "Jugal123 Sharma456";

let result = str
    .replace(/[0-9]/g, "")
    .trim()
    .split(" ")
    .reverse()
    .join(" ");

console.log(result);

Trace it.

💀💀 Final Boss — String + Array
Q28
let str = "javascript is very powerful";

let result = str
    .split(" ")
    .filter(word => word.length > 3)
    .map(word => word.toUpperCase())
    .reverse()
    .join("-");

console.log(result);

Trace:

"javascript is very powerful"
            ↓
         split()
            ↓
        filter()
            ↓
          map()
            ↓
        reverse()
            ↓
         join()
            ↓
        ANSWER
💀💀💀 Extreme
Q29
let str = "  hello HELLO hello JavaScript  ";

let result = str
    .trim()
    .toLowerCase()
    .split(" ")
    .filter(e => e.length > 3)
    .reduce((sum, e) => {

        if (!sum.includes(e)) {
            sum.push(e);
        }

        return sum;

    }, [])
    .sort()
    .join("-");

console.log(result);

You need to understand:

trim
 ↓
toLowerCase
 ↓
split
 ↓
filter
 ↓
reduce
 ↓
sort
 ↓
join