1.

let data='jugal sharma'
console.log(data.includes('a' , 2)) //how it work 
data.includes('a', 0)  // true
data.includes('a', 3)  // true
data.includes('a', 4)  // true
data.includes('a', 8)  // true
data.includes('a', 12) // false
There is no index 12, so:

false
Important

The second argument doesn't mean "find a at index 2."
console.log(data.startsWith('u' ,1))





🧠 Level 1 — Basic traps
Q1
let str = "Jugal";

console.log(str[0]);
console.log(str.at(-1));
console.log(str.at(10));

What is the output?

Q2
let str = "JavaScript";

console.log(str.slice(0, 4));
console.log(str.slice(4));
console.log(str.slice(1,-6));
console.log(str.slice(-6));


What are the three outputs?

Q3
let str = "hello";

console.log(str.toUpperCase());
console.log(str);


Does str change?

🔥 Level 2 — slice() vs substring() vs substr()

let str = "Jugal";

Yes. If you want to check whether the current time is morning, don't compare strings like 12:00 AM and 12:00 PM directly.

Use the Date object's hour:

let now = new Date();
let hour = now.getHours();

if (hour >= 0 && hour < 12) {
    console.log("Morning");
}
Time ranges
00:00 → 11:59  = Morning
12:00 → 16:59  = Afternoon
17:00 → 20:59  = Evening
21:00 → 23:59  = Night

For example:

let now = new Date();
let hour = now.getHours();

if (hour >= 0 && hour < 12) {
    console.log("Good Morning");
} else if (hour >= 12 && hour < 17) {
    console.log("Good Afternoon");
} else if (hour >= 17 && hour < 21) {
    console.log("Good Evening");
} else {
    console.log("Good Night");
}
Why getHours()?
new Date().getHours()

returns a 24-hour number:

12 AM → 0
1 AM  → 1
11 AM → 11
12 PM → 12
1 PM  → 13
11 PM → 23

So it's much easier to compare:

hour >= 0 && hour < 12

rather than comparing "12:00 AM" and "12:00 PM" strings.

let data='jugal sharma karan'
console.log(data.split(' ')[0])
console.log(data.split(' ',1)) first return a elemnt and is return new array

Exactly ✅. You understand it correctly.

let data = 'jugal sharma karan';
1. split(' ')[0]
console.log(data.split(' ')[0]);

First, split() creates an array:

["jugal", "sharma", "karan"]

Then [0] gets the first element:

"jugal"

So the output is:

jugal

Return type: string

2. split(' ', 1)
console.log(data.split(' ', 1));

The 1 is the limit — it tells split() to return only 1 element.

Output:

["jugal"]

Return type: string[]

So your understanding is correct:

split(' ')[0]
       ↓
Array → first element
       ↓
"jugal"       → string


split(' ', 1)
       ↓
Array → limited to 1 element
       ↓
["jugal"]      → array

One important difference:

data.split(' ')[0]  // string
data.split(' ', 1)  // string[]
let str = "Jugal";

console.log(str.substring(-5));
console.log(str.substring(1,-1))
console.log(str.substring(-5 , -1))  

substring() has a special behavior with negative numbers: it treats negative values as 0.

Your string:

let str = "Jugal";

Indexes are:

 J  u  g  a  l
 0  1  2  3  4
1. substring(-5)
console.log(str.substring(-5));

-5 becomes 0:

str.substring(0)

Output:

Jugal
2. substring(1, -1)
console.log(str.substring(1, -1));

-1 becomes 0:

str.substring(1, 0)

substring() then swaps the positions because 1 > 0:

str.substring(0, 1)

Output:

J
3. substring(-5, -1)

Both negative values become 0:

str.substring(0, 0)

Output:

""
Summary
substring(-5)
       ↓
substring(0)
       ↓
"Jugal"


substring(1, -1)
       ↓
substring(1, 0)
       ↓
substring(0, 1)
       ↓
"J"

substring(-5, -1)
       ↓
substring(0, 0)
       ↓
""
Important substring() rules
Negative number → becomes 0
start > end     → positions are swapped

So:

substring(1, -1)

does not mean "from index 1 backward to -1".
 It becomes substring(0, 1).]



Q6 — Very tricky
let str = "abcdef";

console.log(str.slice(4, 1));
console.log(str.substring(4, 1));

What happens?

🔥 Level 3 — split() traps

let data='jugal sharma kumar'
console.log(data.split(' ',1))
console.log(data.split('',1))
console.log(data.split(' ',2)))
Q7
let str = "Jugal";

let data='jugal'
console.log(data.split('',2))

console.log(str.split(""));
console.log(str.split(" "));

3.
console.log(str.split());
Conceptually, JavaScript treats this as:

Don't split the string. Put the whole string into one array element.


explain ::: 

split("")
    ↓
split every character

split(" ")
    ↓
split wherever there is a space

split()
    ↓
don't split
    ↓
["Jugal"]


One important detail

split() always returns an array.

typeof "Jugal".split()



gives:

"object"

because the result is an array.



Three different results?

Q8


let str = "a,b,c";

console.log(str.split(","));
console.log(str.split(",", 2));

str.split(separator, limit)
separator = ","
limit     = 2
Return at most 2 elements in the resulting array.
let str = "a,b,c";

console.log(str.split(","));
console.log(str.split(''))
console.log(str.split(" "));//single array use
console.log(str.split(",", 2));
1. split(",")
console.log(str.split(","));

Comma is the separator:

"a,b,c"
  ↓ split by comma
["a", "b", "c"]

Result:

["a", "b", "c"]
2. split("")
console.log(str.split(""));

Empty string means split every character:

"a,b,c"
 ↓
["a", ",", "b", ",", "c"]

Result:

["a", ",", "b", ",", "c"]

Notice the commas are also characters, so they are included.

3. split(" ")

console.log(str.split(" "));

You are saying:

Split wherever there is a space.

But "a,b,c" has no spaces.

So the whole string stays as one element:

["a,b,c"]

That's why you said single array — yes, exactly.

4. split(",", 2)
console.log(str.split(",", 2));

The second argument is the maximum number f elements to return.

Normally:

"a,b,c".split(",")
// ["a", "b", "c"]

With 2:

"a,b,c".split(",", 2)
// ["a", "b"]

It takes the first 2 resulting elements.

split(separator, limit)
       ↓          ↓
   where to    maximum
    split       items


What happens?

Q 


console.log(str.split(","));
console.log(str.split(",", 2));

// console.log(str.split(' ') ['a', '', 'b', '', 'c'])



Q9 — Tricky
let str = "hello";

console.log(str.split("").reverse().join(""));

Output?

💀 Level 4 — replace() / replaceAll()
Q10
let str = "hello hello hello";

console.log(str.replace("hello", "bye"));
console.log(str.replaceAll("hello", "bye"));

Why are they different?


1. replace() — first matching occurrence
str.replace("hello", "bye")

means:

Find the first "hello" and replace it with "bye".

Original:

hello hello hello

Positions:

1st        2nd        3rd
 ↓          ↓          ↓
hello      hello      hello

replace() finds the first one:

bye hello hello

Output:

"bye hello hello"

It doesn't continue looking for the other "hello" strings when the search argument is a plain string.

2. replaceAll() — every matching occurrence
str.replaceAll("hello", "bye")

means:

Find every "hello" and replace it.

So:

hello hello hello
 ↓     ↓     ↓
bye   bye   bye

Output:

"bye bye bye"