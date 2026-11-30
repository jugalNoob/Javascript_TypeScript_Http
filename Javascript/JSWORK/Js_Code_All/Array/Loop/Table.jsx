es, for...in can feel more important when you're learning objects, especially because it lets you access object keys and values.

But both are important for different situations:

for...in
→ keys / indexes
→ mainly objects
→ also works with arrays

for...of
→ values
→ mainly arrays, strings, Maps, Sets
Example

Object → for...in

let user = {
    name: "jugal",
    age: 45
}

for (let key in user) {
    console.log(key, user[key])
}

Output:

name jugal
age 45

Array → for...of

let data = [10, 20, 30]

for (let value of data) {
    console.log(value)
}

Output:

10
20
30
For your backend/React JavaScript learning

I recommend learning them in this order:

1. for loop
2. for...in       ← learn well
3. for...of       ← learn well
4. forEach()
5. map()
6. filter()
7. reduce()

Important: Don't think "for...in is better than for...of." Think:

in = what is the key/index?
of = what is the value?