| Validation            | Method                                                                                 |
| --------------------- | -------------------------------------------------------------------------------------- |
| Is array              | `Array.isArray(arr)`                                                                   |
| Not empty             | `arr.length > 0`                                                                       |
| All numbers           | `arr.every(item => typeof item === "number")` or `arr.every(Number.isFinite)`          |
| All strings           | `arr.every(item => typeof item === "string")`                                          |
| All objects           | `arr.every(item => typeof item === "object" && item !== null && !Array.isArray(item))` |
| Positive numbers      | `arr.every(item => item > 0)`                                                          |
| Integers only         | `arr.every(Number.isInteger)`                                                          |
| No `null`/`undefined` | `arr.every(item => item != null)`                                                      |
| No duplicates         | `new Set(arr).size === arr.length`                                                     |
