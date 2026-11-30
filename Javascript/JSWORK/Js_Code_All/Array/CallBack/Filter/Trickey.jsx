
const data = [
  { name: "B", age: 20 },
  { name: "Aman", age: 25 }
]
.filter(e=>e.name.startsWith('A') && e.age> 20)

console.log(data);



Tricky example
let data = [0, 1, 2, 3]
  .filter(x => x);

console.log(data);

Evaluation:

0 -> falsy ❌
1 -> truthy ✅
2 -> truthy ✅
3 -> truthy ✅

::::::::::::::::::::::::::::::::::::


Tricky Interview Example

let data = ["J", "U", "G", "A", "L"];

console.log(
  data.reduce((a, b) => a + b)
);

Output:

"JUGAL"


console.log(
  data.reduceRight((a, b) => a + b)
);

Output:

"LAGUJ"

Because the order matters for strings.