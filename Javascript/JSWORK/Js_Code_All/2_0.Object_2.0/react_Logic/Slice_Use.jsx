let data = [
  {
    name: 'jugal',
    arr: [10, 20, 30, 40, 50, 60]
  },
  { name: 'karan' }
];

const [{ name, arr }] = data;

console.log(arr.slice(0, 3));        // Easier
console.log(data[0].arr.slice(0, 3)); // Direct access

console.log(data);