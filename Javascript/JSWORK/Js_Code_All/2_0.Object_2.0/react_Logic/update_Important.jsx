

let data = [
  { name: 'jugal' },
  { name: 'karan' }
];

// Add at index 1
data.splice(1, 0, { name: 'nanu' });
console.log(data);



2 . 


let data = [
  {
    name: 'jugal',
  },
  { name: 'karan' }
];


data.push(
  { name: 'nanu' },
  { name: 'ankit' }
);


3 .


1. splice() — add or replace
Add a value without deleting anything:
let data = [10, 20];

data.splice(0, 0, 100);
console.log(data); // [100, 10, 20]




2. with() — replace a value by index
let data = [10, 20];

let result = data.with(0, 100);

console.log(result); // [100, 20]
console.log(data);   // [10, 20]