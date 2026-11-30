let data='jugalsharm'
console.log(data.slice(0,3,-1))

// -------------->>

console.log(data.replace('j' ,'J'))
console.log(data.replaceAll('jugal','JUGAL'))




--->>> --------------->> 

let data='jugalsharm'
console.log(data.split('').reverse().join(''))

-->>>

console.log(str.startsWith("jug")); // true
console.log(str.endsWith("ma"));    // true
console.log(str.includes("sha"));   // true
startsWith() → checks beginning
endsWith() → checks ending
includes() → checks anywhere in the string


---------------------------------------->>>


| Method         | Purpose         | Return Value  |
| -------------- | --------------- | ------------- |
| `startsWith()` | Check beginning | `true/false`  |
| `endsWith()`   | Check ending    | `true/false`  |
| `includes()`   | Check anywhere  | `true/false`  |
| `search()`     | Find position   | index or `-1` |



let email = "admin@gmail.com";

console.log(email.startsWith("admin")); // true
console.log(email.endsWith(".com"));    // true
console.log(email.includes("@"));       // true
console.log(email.search("@"));         // 5


1. startsWith()

Checks if the string starts with a specific value.

data.startsWith('juga')

Checks:

"jugalsharm"
^^^^
"juga"

Output:

true

Returns only true or false.

2. endsWith()

Checks if the string ends with a specific value.

data.endsWith('arm')

Checks:

jugalsharm
       ^^^
       arm

Output:

true

Returns only true or false.

3. includes()

Checks if the string contains a value anywhere.

data.includes('j')

Checks:

jugalsharm
^

Output:

true

Also returns only true or false.

Example:

console.log(data.includes('sha')); // true
console.log(data.includes('xyz')); // false
4. search()

Returns the index position of the first match.

data.search('j')

Output:

0

Because:

j u g a l s h a r m
0 1 2 3 4 5 6 7 8 9

j is at index 0.

If not found:

console.log(data.search('x'));

Output:

-1