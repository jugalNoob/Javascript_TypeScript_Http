console.log("".split(""));

Tricky Interview Question
console.log("".split());

Output:

[""]

Why?

When no separator is provided, split() returns an array containing the entire string as one element.

"abc".split();
// ["abc"]

"".split();
// [""]
Summary
| Code              | Output          |
| ----------------- | --------------- |
| `"abc".split("")` | `["a","b","c"]` |
| `"".split("")`    | `[]`            |
| `"abc".split()`   | `["abc"]`       |
| `"".split()`      | `[""]`          |
