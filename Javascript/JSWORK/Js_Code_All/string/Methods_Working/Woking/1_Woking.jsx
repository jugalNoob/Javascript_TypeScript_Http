let str = "JavaScript";

console.log(str.substring(2, 6));

Let's index the string:

index:  0 1 2 3 4 5 6 7 8 9
        J a v a S c r i p t
str.substring(2, 6)

means:

start = 2
end   = 6

Take:

index 2 → v ✅
index 3 → a ✅
index 4 → S ✅
index 5 → c ✅
index 6 → stop ❌

Result:

"vaSc"


1. substring(2)

If you don't give end:

let str = "JavaScript";

console.log(str.substring(2));

It means:

start = 2
end = string.length

Result:

"vaScript"


"JavaScript".substring(-2, 6) // think -2 is a 0
// "JavaS"

substring(6, 2)

start = 6
end = 2

6 > 2
 ↓
SWAP

start = 2
end = 6

 ↓

"vaSc"

substring()
→ swaps start/end

slice()
→ does NOT swap
→ start > end → empty string


2 . AT()

Why does -1 give the last character?

.at() supports negative indexes.

positive indexes:

 0  1  2  3  4  5  6  7  8  9
 J  a  v  a  S  c  r  i  p  t

negative indexes:

-10 -9 -8 -7 -6 -5 -4 -3 -2 -1
 J   a  v  a  S  c  r  i  p  t


:::::::::::::::::::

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