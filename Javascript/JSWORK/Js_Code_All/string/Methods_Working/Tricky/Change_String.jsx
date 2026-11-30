🔥 One rule

Unlike arrays:

Array
→ some methods mutate original

String
→ strings are immutable
→ string methods return a new string

For example:

let str = "hello";

str.toUpperCase();

console.log(str);

Still:

hello

Because you didn't save the returned string.

You need:

str = str.toUpperCase();

Now:

HELLO

That immutability + chaining + slice/substring + coercion + regex combination is where the really tricky JavaScript string questions start.



| Method          | Changes original? | Main purpose            |
| --------------- | ----------------: | ----------------------- |
| `at()`          |                 ❌ | Get character           |
| `charAt()`      |                 ❌ | Get character           |
| `slice()`       |                 ❌ | Extract string          |
| `substring()`   |                 ❌ | Extract string          |
| `split()`       |                 ❌ | String → Array          |
| `includes()`    |                 ❌ | Search                  |
| `startsWith()`  |                 ❌ | Check beginning         |
| `endsWith()`    |                 ❌ | Check ending            |
| `indexOf()`     |                 ❌ | Find index              |
| `replace()`     |                 ❌ | Replace                 |
| `replaceAll()`  |                 ❌ | Replace all             |
| `trim()`        |                 ❌ | Remove outer whitespace |
| `toUpperCase()` |                 ❌ | Uppercase               |
| `toLowerCase()` |                 ❌ | Lowercase               |
| `concat()`      |                 ❌ | Join strings            |
| `repeat()`      |                 ❌ | Repeat string           |
