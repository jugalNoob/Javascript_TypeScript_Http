const [
  { name: names },
  { name: secondName, age: ages },
  { age },
  { namess = "jugalsharma" } = {}
] = ob;

console.log(names);       // jugal
console.log(secondName);  // karan
console.log(ages);        // 20
console.log(age);         // 25
console.log(namess);      // jugalsharma