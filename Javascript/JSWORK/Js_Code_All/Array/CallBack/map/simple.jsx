let data=[10 , 20 , 30 , 40]
.map(ele=>ele == 10) // why cond time not work
.map(ele => ele *2) // multiply is work
console.log(data)


[10,20,30,40]
      │
      ▼
map(x => x == 10)

[true,false,false,false]
      │
      ▼
map(x => x * 2)

[2,0,0,0]
//


------------------------------>>>>

const users = [
  { name: "karan", age: 20 },
  { name: "anku", age: 25 },
    { name: "jugal", age: 25 }
]
.map(ele =>({names:ele.name}))

console.log(users)



// --- >> 

let data=[10 , 20 , 30 , 40 , 50]

.map(ele=>({number:ele}))
console.log(data)




------------------------------------------>>>L<<<><><></></></>


const users = [
  { name: "karan", age: 20 },
  { name: "anku", age: 25 },
    { name: "jugal", age: 25 }
]
.map(ele =>({names:ele.name , numberage:ele.age}))

console.log(users)


:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::


const users = [
  { name: "karan", age: 20 },
  { name: "anku", age: 25 },
  { name: "jugal", age: 25 }
];

const result = users[0].name + " " + users[1].name;

console.log(result);