| Code                                  | Type              | Result   |
| ------------------------------------- | ----------------- | -------- |
| `"jugal"`                             | Primitive         | `string` |
| `new String("jugal")`                 | Object            | `object` |
| `"jugal" == new String("jugal")`      | Loose equality    | `true`   |
| `"jugal" === new String("jugal")`     | Strict equality   | `false`  |
| `new String("a") === new String("a")` | Object comparison | `false`  |



In JavaScript, there are two main ways to create a string.

1. String Primitive (Recommended)
let str = "jugal";

console.log(str);
console.log(typeof str);

Output

jugal
string

This is a primitive string. It is the most common and recommended way to create strings.

2. String Object
let str1 = new String("karan");

console.log(str1);
console.log(typeof str1);

Output

[String: 'karan']
object

Here, new String() creates a String object, not a primitive string.

Tricky Interview Questions
1. typeof
let str = "jugal";
let str1 = new String("jugal");

console.log(typeof str);
console.log(typeof str1);

Output

string
object
2. Equality (==)
let str = "jugal";
let str1 = new String("jugal");

console.log(str == str1);

Output

true

Because == converts the object to its primitive value before comparing.

3. Strict Equality (===)
let str = "jugal";
let str1 = new String("jugal");

console.log(str === str1);

Output

false

=== checks both value and type.

str → Primitive (string)
str1 → Object (object)

Different types → false.

4. Two String Objects
let str1 = new String("jugal");
let str2 = new String("jugal");

console.log(str1 == str2);
console.log(str1 === str2);

Output

false
false

Each new String() creates a different object in memory.

Memory

str1 ───► Object A ("jugal")

str2 ───► Object B ("jugal")

Although they contain the same text, they are different objects.

5. Convert String Object to Primitive
let str1 = new String("karan");

console.log(str1.valueOf());

Output
