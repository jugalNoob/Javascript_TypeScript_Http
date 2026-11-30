map()
filter()
reduce()
find()
findIndex()
some()
every()
slice()
splice()
sort()
flat()
flatMap()
includes()
concat()
push()
pop()
shift()
unshift()


| Method            | Returns          | Changes Original Array? | Purpose                             |
| ----------------- | ---------------- | ----------------------- | ----------------------------------- |
| `push()`          | New length       | ✅ Yes                   | Add at end                          |
| `pop()`           | Removed element  | ✅ Yes                   | Remove from end                     |
| `unshift()`       | New length       | ✅ Yes                   | Add at beginning                    |
| `shift()`         | Removed element  | ✅ Yes                   | Remove from beginning               |
| `concat()`        | New array        | ❌ No                    | Merge arrays                        |
| `slice()`         | New array        | ❌ No                    | Extract portion                     |
| `splice()`        | Removed elements | ✅ Yes                   | Insert/Delete/Replace               |
| `at()`            | Element          | ❌ No                    | Access by index (supports negative) |
| `indexOf()`       | Index / -1       | ❌ No                    | Find first match                    |
| `lastIndexOf()`   | Index / -1       | ❌ No                    | Find last match                     |
| `includes()`      | Boolean          | ❌ No                    | Check existence                     |
| `find()`          | Element          | ❌ No                    | First matching element              |
| `findIndex()`     | Index            | ❌ No                    | First matching index                |
| `findLast()`      | Element          | ❌ No                    | Last matching element               |
| `findLastIndex()` | Index            | ❌ No                    | Last matching index                 |
| `some()`          | Boolean          | ❌ No                    | At least one matches                |
| `every()`         | Boolean          | ❌ No                    | All must match                      |
| `filter()`        | New array        | ❌ No                    | Keep matching items                 |
| `map()`           | New array        | ❌ No                    | Transform items                     |
| `forEach()`       | `undefined`      | ❌ No                    | Iterate                             |
| `reduce()`        | Single value     | ❌ No                    | Accumulate                          |
| `reduceRight()`   | Single value     | ❌ No                    | Accumulate from right               |
| `flat()`          | New array        | ❌ No                    | Flatten nested arrays               |
| `flatMap()`       | New array        | ❌ No                    | Map + Flat                          |
| `join()`          | String           | ❌ No                    | Convert to string                   |
| `reverse()`       | Array            | ✅ Yes                   | Reverse array                       |
| `sort()`          | Array            | ✅ Yes                   | Sort array                          |
| `toSorted()`      | New array        | ❌ No                    | Immutable sort                      |
| `toReversed()`    | New array        | ❌ No                    | Immutable reverse                   |
| `fill()`          | Array            | ✅ Yes                   | Fill values                         |
| `copyWithin()`    | Array            | ✅ Yes                   | Copy part internally                |
| `entries()`       | Iterator         | ❌ No                    | Index-value pairs                   |
| `keys()`          | Iterator         | ❌ No                    | Indexes                             |
| `values()`        | Iterator         | ❌ No                    | Values                              |
| `Array.from()`    | New array        | ❌ No                    | Convert iterable                    |
| `Array.of()`      | New array        | ❌ No                    | Create array from arguments         |
| `isArray()`       | Boolean          | ❌ No                    | Check if array                      |



A senior Node.js interview typically focuses most on:

map()
filter()
reduce()
some()
every()
find()
findIndex()
slice() vs splice()
sort()
flat() / flatMap()
Array destructuring
Spread operator (...)
Iterators (entries(), keys(), values(