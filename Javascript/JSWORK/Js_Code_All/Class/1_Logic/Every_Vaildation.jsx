let ob = [
  { name: 'jugal', age: 45 },
  { name: 'karan', age: 20 },
  { name: 'anku', age: 25 }
];

let result = ob.every(e => 'name' in e && 'age' in e);

console.log(result);

  
console.log('name' in ob[0])