   let data1 = [
  { name: 'jugal', shop: 'laptop' ,age:10 },
  { name: 'karan', shop: 'mobile',age:20 },
  { name: 'anku', shop: 'sextoy' ,age:30 }
]


.filter(el =>el.age >=18)
console.log(data1)


let data=[1 , 2 , 3 , 4 , true , false , 'jugal sharma']
.filter(el=>el>0 && typeof el === "number")
.reduce((sum,e)=>sum+e,0)
console.log(data)




Below are Filter and Reduce examples — starting from beginner →
 intermediate → hard real-world examples.
All examples use very simple, clean JavaScript.

✅ 1. FILTER — Base to Advanced
🔹 Base Example – Filter even numbers
const nums = [1, 2, 3, 4, 5, 6];

const evens = nums.filter(n => n % 2 === 0);

console.log(evens); // [2, 4, 6]

🔹 Base Example – Filter strings longer than 3 letters
const words = ["hi", "hello", "cat", "javascript"];

const longWords = words.filter(w => w.length > 3);

console.log(longWords);

🔹 Mid Example – Filter objects by age > 18
const users = [
  { name: "A", age: 17 },
  { name: "B", age: 20 },
  { name: "C", age: 25 },
];

const adults = users.filter(u => u.age > 18);

console.log(adults);

🔹 Mid Example – Remove falsy values

Falsy: 0, "", null, undefined, false, NaN

const arr = [0, 1, "", "hi", null, "ok", false];

const clean = arr.filter(Boolean);

console.log(clean); // [1, "hi", "ok"]

🔹 Hard Example – Filter nested object data

Scenario: get products that are in stock AND price > 1000.

const products = [
  { 
    id: 1,
    info: { price: 2000, stock: 10 }
  },
  {
    id: 2,
    info: { price: 500, stock: 0 }
  },
  {
    id: 3,
    info: { price: 1500, stock: 3 }
  }
];

const result = products.filter(p => 
  p.info.price > 1000 && p.info.stock > 0
);

console.log(result);

🔹 Real-life Example – Search filter
const items = [
  "Laptop",
  "Mobile",
  "Camera",
  "Charger"
];

const search = "ca";

const result = items.filter(i =>
  i.toLowerCase().includes(search.toLowerCase())
);

console.log(result); // ["Camera", "Charger"]
