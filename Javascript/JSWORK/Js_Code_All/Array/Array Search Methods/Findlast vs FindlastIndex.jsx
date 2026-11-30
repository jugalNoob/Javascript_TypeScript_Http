| Method            | Searches     | Returns |
| ----------------- | ------------ | ------- |
| `find()`          | Left → Right | Element |
| `findIndex()`     | Left → Right | Index   |
| `findLast()`      | Right → Left | Element |
| `findLastIndex()` | Right → Left | Index   |




let data=[10 , 20 , 30 , 60]
.findLast(el=>el)
console.log(data)



Better Examples
Find last even number
let data = [11, 20, 31, 40, 55];

console.log(
  data.findLast(el => el % 2 === 0)
);

Output:



///--->>#

let data=[10 , 20 , 30 , 60]
.findLastIndex(el=>el)
console.log(data)


Better Examples
Find last even number
let data = [11, 20, 31, 40, 55];

console.log(
  data.findLast(el => el % 2 === 0)
);

Output:

40