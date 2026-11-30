| Method            | Searches     | Returns |
| ----------------- | ------------ | ------- |
| `find()`          | Left → Right | Element |
| `findIndex()`     | Left → Right | Index   |
| `findLast()`      | Right → Left | Element |
| `findLastIndex()` | Right → Left | Index   |


//Find ---------------------Search Array

let data=[10 , 20 , 30 , 60]
.find(el=>el  ===10)
.find(el=>el  ===10)
.find(el=>el  <10) //Undifdeind
console.log(data)


//Find Index ---------------------->>


data.findIndex(x => x > 20); // 2


let data=[10 , 20 , 30 , 60]
// .findIndex(ele=>ele > 20)
.findIndex(ele=>ele < 0) //-1
console.log(data)



///FindLastInde ////////////////////////



