Basic --------->>

let array = [];

if(Array.isArray(array) && array.length > 0){
    console.log("Array has elements");
}else{
    console.log("Array is empty");
}


let data=[]


if(data.length > 0  && Array.isArray(data)){
    console.log(true)
}else{
    console.log(false)
}

console.log(Array.isArray(data))
console.log(data.length > 0)
console.log(data.length === 0)


let data='jugalshgarma'
console.log(data.split('').reverse().join(''))





let data = ['jugal']

if (Array.isArray(data) && data.length > 0) {
    console.log(data)
} else {
    console.log(false)
}




///////  ---------------  Array Validation ------------------>>


let data = ['jugal', 'sharma']

if (
  Array.isArray(data) &&
  data.length > 0 &&
  data.every(item => typeof item === 'string')
) {
    console.log('Valid array of strings')
} else {
    console.log('Invalid')
}


Great — now you’re moving into advanced array validation 🔥
Let’s focus on this part:

👉 Type check using .every()

🧠 What is .every()?

👉 .every() checks:

“Do ALL elements satisfy a condition?”

🎯 Basic Syntax
array.every(callback)

Returns true → if ALL pass
Returns false → if ANY fail
✅ Your Advanced Validation
Check: array + not empty + all strings
let data = ['jugal', 'sharma']

if (
  Array.isArray(data) &&
  data.length > 0 &&
  data.every(item => typeof item === 'string')
) {
    console.log('Valid array of strings')
} else {
    console.log('Invalid')
}

🔍 Dry Run
['jugal', 'sharma']

'jugal' → string ✅
'sharma' → string ✅

👉 .every() → true

❌ Example (Fail Case)
let data = ['jugal', 123]

'jugal' → string ✅
123 → number ❌

👉 .every() → false

🔥 More Advanced Examples
✅ 1. Array of numbers only
data.every(item => typeof item === 'number')

✅ 2. Positive numbers only
data.every(item => item > 0)

✅ 3. Non-empty strings
data.every(item => typeof item === 'string' && item.trim() !== '')

✅ 4. Objects with specific key
let users = [{name:'a'}, {name:'b'}]

users.every(user => 'name' in user)

🚀 Super Advanced (Nested Validation)
let data = [['a','b'], ['c','d']]

let isValid = Array.isArray(data) &&
  data.every(inner =>
    Array.isArray(inner) &&
    inner.every(item => typeof item === 'string')
  )

console.log(isValid)

⚠️ Important Edge Case
[].every(...) // true


👉 Empty array always returns true

✔ So always add:

data.length > 0

🎯 Interview One-Liner

“I use Array.isArray with .every() to ensure all elements meet a condition, making validation strict and reliable.”

💡 Pro Tip

👉 Combine conditions:

data.every(item => typeof item === 'string' && item.length > 2)

🔥 Real-World Use
API request validation
Form validation
Data sanitization
Schema checking