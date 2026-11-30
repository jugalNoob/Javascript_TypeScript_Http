1. Check if value is an Array
Array.isArray(data)

Output

true
2. Check Array is Not Empty
if (Array.isArray(data) && data.length > 0) {
    console.log("Valid Array");
}
3. Check Every Element is Number
const isValid = data.every(item => typeof item === "number");

console.log(isValid);

Output

true
4. Check No Null or Undefined
const valid = data.every(item => item != null);

console.log(valid);
5. Check No NaN
const valid = data.every(Number.isFinite);

console.log(valid);

Example

[10, 20, NaN]

Output

false
6. Check Integer Only
const valid = data.every(Number.isInteger);

console.log(valid);

Example

[10, 20, 30]
true

Example

[10, 20.5]
false
7. Check Positive Numbers
const valid = data.every(num => num > 0);

console.log(valid);
8. Check Array Contains Only Strings
const names = ["A", "B", "C"];

console.log(
    names.every(item => typeof item === "string")
);
9. Mixed Type Validation
const arr = [10, "Hello", true];

const valid = arr.every(item =>
    ["number", "string", "boolean"].includes(typeof item)
);

console.log(valid);



10. Check Nested Array

const arr = [[1], [2], [3]];

console.log(
    arr.every(Array.isArray)
);

Output

true


11. Check Object Array


const users = [
    { name: "John" },
    { name: "Sam" }
];

const valid = users.every(

    user => typeof user === "object" &&
            user !== null &&
            !Array.isArray(user)
);


console.log(valid);



12. Check Required Property


const users = [
    { name: "John", age: 20 },
    { name: "Sam", age: 25 }
];

const valid = users.every(user =>
    "name" in user &&
    "age" in user
);

console.log(valid);