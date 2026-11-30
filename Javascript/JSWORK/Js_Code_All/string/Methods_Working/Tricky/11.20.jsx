Q11
let str = "JavaScript";

let result = str.replace("Java", "Type");

console.log(result);
console.log(str);

Does str change?

Q12 — Tricky
let str = "abc123abc";

console.log(str.replace("abc", "X"));
console.log(str.replaceAll("abc", "X"));

Output?

🔥 Level 5 — trim()
Q13
let str = "   Jugal Sharma   ";

console.log(str.trim());
console.log(str);

Does the original change?

Q14 — Tricky
let str = "   hello   world   ";

console.log(str.trim().split(" "));

let str = "   hello   world   ";

console.log(str.trim().split(" "));
Step 1: trim()

trim() removes whitespace only from the beginning and the end.

Before:

"   hello   world   "
 ↑↑↑             ↑↑↑
 remove          remove

After:

"hello   world"

Notice the spaces between hello and world remain.

Why?

Because trim() does not remove spaces inside the string.

What is the result?


7.   

let str = "   hello   world   ";


console.log(str.trim())//BEGINNING + END
It does not remove:

INSIDE


🔥 Level 6 — includes, startsWith, endsWith
Q15
let str = "JavaScript";

let str = "JavaScript";

console.log(str.includes("Java"));
console.log(str.includes("java"));
console.log(str.startsWith("Java"));
console.log(str.endsWith("t"));

console.log(['string'].includes('string'))
Which are true?

Remember: case-sensitive.

Q16 — Tricky
let str = "JavaScript";

console.log(str.includes("Script", 4));
console.log(str.includes("Java", 4));
Important point

The second parameter does not mean:

"Search exactly at index 4."

"JavaScript"

         ↓ start searching here
         4
         ↓
J a v a S c r i p t
        └──────┘
         Script


         str.includes("Script", 4)

Means:

Start searching from index 4.

Index 4 is:

J a v a S c r i p t
        ↑
      index 4

"Script" starts at index 4, so:



What does the second argument do?

🔥 Level 7 — charAt() vs at() vs [index]
Q17
let str = "Jugal";

console.log(str[0]);
console.log(str.at(0));
console.log(str.charAt(0));

console.log(str[-1]);
console.log(str.at(-1));
console.log(str.charAt(-1));

Which ones give the last character?

Q18 — Very tricky
Yes 👍 These three methods look similar, but negative indexes behave differently.

let str = "Jugal";

Indexes:

index:  0   1   2   3   4
char:   J   u   g   a   l
1. str[0]
console.log(str[0]);
// "J"

[] accesses a character using its normal index.

str[0] // J
str[1] // u
str[4] // l

But:

str[-1]

does not mean last character.

console.log(str[-1]);
// undefined

JavaScript's normal string bracket indexing doesn't support negative indexes.

2. str.at()
console.log(str.at(0));
// "J"

Normal index works:

str.at(0) // J
str.at(4) // l

But .at() also supports negative indexes:

console.log(str.at(-1));
// "l"

Think:

index:   0   1   2   3   4
char:    J   u   g   a   l
                         ↑
                        -1

So:

str.at(-1) // l
str.at(-2) // a
str.at(-3) // g
3. str.charAt()
console.log(str.charAt(0));
// "J"

Normal indexes work:

str.charAt(0) // J
str.charAt(4) // l

But charAt() does not support negative indexes.

console.log(str.charAt(-1));
// ""

Notice this is an empty string, not undefined.

Your complete example
let str = "Jugal";

console.log(str[0]);          // "J"
console.log(str.at(0));       // "J"
console.log(str.charAt(0));   // "J"

console.log(str[-1]);         // undefined
console.log(str.at(-1));      // "l"
console.log(str.charAt(-1));  // ""
What are the three outputs?

💀 Level 8 — Coercion
Q19
let a = "10";
let b = 20;

console.log(a + b);//10 + 20 
console.log(a - b);// 10 -20 
console.log(a * b);

console.log(10-20)
Why are the results different?

Q20
console.log("5" + 2);
console.log("5" - 2);
console.log("5" * 2);
console.log(Math.floor("5" / 2));


Predict all four.