let ob = [
  { name: 'jugal', age: 45 },
  { name: 'karan', age: 20, addres: { pin: [10, 20, 30] } },
  { name: 'anku', age: 25 }
];



let obj=[...ob[0]]
let obj=Object.assign({} , ob[0])

obj.name='jugalsharma'

console.log(obj.name)
console.log(obj)
console.log(ob)