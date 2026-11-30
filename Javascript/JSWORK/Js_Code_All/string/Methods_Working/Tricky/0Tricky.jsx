



let data='jugalsharma'
let ui=data.toUpperCase()
console.log(ui===data)

let data='jugalsharma'
console.log(data.toUpperCase())



Here are 20 tricky JavaScript String questions for interviews/practice.

1
console.log("5" + 2);
console.log("5" - 2);
2

Because data is a string, not a number.

let data = '15550';


console.log(data[0]);

Output:

1
Why?

A string is a sequence of characters, and JavaScript uses zero-based indexing:

String:   1   5   5   5   0
Index:    0   1   2   3   4

So:

data[0] // '1'
data[1] // '5'
data[2] // '5'
data[3] // '5'
data[4] // '0'

Notice that the result is a string:

console.log(typeof data[0]);

Output:

string

Even though it looks like the number 1, it is actually the character '1'






3
const str = "JavaScript";
str[0] = "X";


console.log(str);
4
console.log("abc" == new String("abc"));
console.log("abc" === new String("abc"));
5
console.log(typeof "hello");
console.log(typeof new String("hello"));
6
console.log("2" > "10");
console.log(2 > 10);
7
console.log("hello" + true);
console.log("hello" + null);
8
console.log("hello".slice(-3));
console.log("hello".substring(-3));
9
console.log("JavaScript".substring(4, 0));
console.log("JavaScript".slice(4, 0));
10
console.log("hello".includes(""));
11
console.log("banana".replace("a", "X"));
console.log("banana".replaceAll("a", "X"));
12
console.log("1,2,3".split());
console.log("1,2,3".split(""));
console.log("1,2,3".split(","));
13
console.log("   hello   ".trim().length);
14
const str = "abc";


console.log(str.charAt(10));
console.log(str[10]);
15
console.log("hello".indexOf("l"));
console.log("hello".lastIndexOf("l"));
16
console.log("abc".repeat(0));
console.log("abc".repeat(2));
17

data.startsWith('j', 1)

means:

"Starting at index 1, does the string start with 'j'?"



console.log("hello".endsWith("lo", 5));
18
console.log("A".charCodeAt(0));
console.log(String.fromCharCode(65));
19
const str = "😊";


console.log(str.length);
console.log([...str].length);