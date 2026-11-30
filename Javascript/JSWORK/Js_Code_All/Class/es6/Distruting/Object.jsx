let ob = [
  { name: 'jugal', age: 45 },
  { name: 'karan', age: 20, addres: { pin: [10, 20, 30] } },
  { name: 'anku', age: 25 }
];

const [{ name:names }, { name: secondName ,
   age:ages }, { age } , {namess='jugalsharma'}={}] = ob;

console.log(names);        // jugal
console.log(ages)
console.log(secondName);  // karan
console.log(age);         // 25
console.log(namess)