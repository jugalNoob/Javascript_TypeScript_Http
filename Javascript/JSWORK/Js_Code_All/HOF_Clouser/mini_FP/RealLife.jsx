🍔 Real-Life FP Example: Making a Burger

Imagine you’re making a burger.

🔴 Normal (non-FP) way

You keep changing the same burger again and again.

Start burger
→ add bun
→ add patty
→ add sauce
→ add cheese


You mutate the same thing.

🟢 FP way (Functional Programming)

Each step is a function.
Each function returns a new burger.

plainBurger
→ addBun(plainBurger)
→ addPatty(burger)
→ addSauce(burger)
→ addCheese(burger)


You never modify the original burger 🍔

🧠 FP rules explained with burger
1️⃣ Pure functions

Same input → same output

const addCheese = burger => ({
  ...burger,
  cheese: true
})


No randomness. No outside change.

2️⃣ Immutability

Don’t change original data

const burger = { bun: true }
const newBurger = addCheese(burger)

console.log(burger)     // { bun: true }
console.log(newBurger) // { bun: true, cheese: true }

3️⃣ Composition (assembly line)

Small steps combined together.

const makeBurger = pipe(
  addBun,
  addPatty,
  addSauce,
  addCheese
)

makeBurger({})


Just like a factory conveyor belt 🏭

🛒 Another real-life example: Online shopping cart
Problem

Get products

Apply discount

Add tax

Get final price

❌ Normal way
let total = 0
for (let p of products) {
  total += p.price
}
total = total * 0.9
total = total * 1.18

✅ FP way (clear steps)
const sum = arr => arr.reduce((a, b) => a + b, 0)
const discount = total => total * 0.9
const tax = total => total * 1.18

const checkout = pipe(sum, discount, tax)

checkout([100, 200, 300])


Readable like a sentence 📖

🚗 Real-life analogy: Car service
Dirty car
→ wash
→ dry
→ polish
→ ready car


Each step:

Does one thing

Doesn’t break previous steps

Easy to replace or reorder

🎯 Why FP is powerful (in real life)

✅ Easy to understand
✅ Easy to test
✅ Easy to debug
✅ Easy to scale
✅ Less bugs (no shared state)

🧠 One-line interview answer

“Functional Programming is like an assembly line: data flows through small pure functions, each returning a new result without modifying the original data.”