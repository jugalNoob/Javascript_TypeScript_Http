🧠 1. What is a Prototype? (Simple Meaning)

Prototype = a fallback object

If a property is not found on the object, JavaScript looks at its prototype.

Example:

let obj = { name: "jugal" }

obj.toString() // where does this come from?


➡ Comes from Object.prototype

🔗 2. Prototype Chain (Core Concept)

When you access:

obj.x


JS engine does:

1️⃣ obj.x ?
2️⃣ Not found → obj.__proto__
3️⃣ Not found → obj.__proto__.__proto__
4️⃣ Continue...
5️⃣ Stop at null


This linked lookup is the prototype chain.

🧬 3. __proto__ (Actual Meaning)
What is __proto__?

__proto__ is a getter/setter that exposes the internal [[Prototype]].

obj.__proto__ === Object.prototype // true


⚠️ Not recommended in production (slow, legacy)

Preferred:

Object.getPrototypeOf(obj)
Object.setPrototypeOf(obj, proto)

🏗️ 4. Types of Prototypes (IMPORTANT)
🔹 1️⃣ Object Prototype
let obj = {}


Architecture:

obj → Object.prototype → null


Methods:

toString()

hasOwnProperty()

valueOf()

🔹 2️⃣ Function Prototype
function test() {}


Facts:

Functions are objects

Functions have two roles

test
 ├─ [[Prototype]] → Function.prototype
 └─ prototype → {}   👈 used for instances

🔹 3️⃣ Constructor Prototype (.prototype)
function User(name) {
  this.name = name
}

const u1 = new User("jugal")


Chain:

u1 → User.prototype → Object.prototype → null


🧠 .prototype is used ONLY when new is used

🔹 4️⃣ Array Prototype
let arr = []


Chain:

arr → Array.prototype → Object.prototype → null


Array methods live here:

map

filter

find

includes

🔹 5️⃣ Class Prototype (ES6)
class User {
  login() {}
}


Same as constructor functions:

instance → User.prototype → Object.prototype → null


Classes are syntactic sugar.

🔹 6️⃣ Null Prototype (Special Case)
const dict = Object.create(null)


Chain:

dict → null


❌ No toString
❌ No hasOwnProperty

Used for:

Safe dictionaries

Avoid prototype pollution

🔥 5. .prototype vs __proto__ (INTERVIEW FAV)


| Feature   | `.prototype`            | `__proto__`               |
| --------- | ----------------------- | ------------------------- |
| Exists on | Constructor functions   | All objects               |
| Purpose   | Blueprint for instances | Actual inheritance link   |
| Used when | `new` keyword           | Property lookup           |
| Type      | Normal object           | Accessor to [[Prototype]] |



One-liner:

.prototype is what will be inherited, __proto__ is what is inherited from.

🧪 6. Proof Example
function A() {}
const a = new A()

a.__proto__ === A.prototype // true
A.prototype.__proto__ === Object.prototype // true

🧠 7. Prototype Chain Resolution Order

Example:

a.method()

a
 ↓
A.prototype
 ↓
Object.prototype
 ↓
null ❌

⚠️ 8. Common Prototype Mistakes
❌ Overwriting prototype
User.prototype = {
  login() {}
}


Better:

User.prototype.login = function () {}

❌ Using arrow functions
User.prototype.login = () => {} // ❌


Arrow functions don’t have this.

🔐 9. Prototype Pollution (Security)
obj.__proto__.isAdmin = true


Dangerous in APIs accepting user input.

Prevent using:

Object.create(null)

📊 10. Full Architecture Diagram
Object.prototype → null
      ▲
Array.prototype
      ▲
   arr

Function.prototype
      ▲
   constructor
      ▲
   instance

🏁 Interview Master One-Liner

JavaScript uses prototype-based inheritance where objects delegate property access to their prototype via an internal [[Prototype]] link, forming a prototype chain that ends at null.