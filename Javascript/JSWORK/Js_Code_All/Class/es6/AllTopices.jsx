ES6 Object Topics in JavaScript

ES6 introduced many powerful object features used heavily in modern backend/frontend development.

1. Object Property Shorthand

Before ES6:

let name = 'jugal'
let age = 22

let obj = {
    name: name,
    age: age
}

ES6:

let name = 'jugal'
let age = 22

let obj = {
    name,
    age
}


2. Method Shorthand

Old:

let obj = {
    getName: function(){
        return 'jugal'
    }
}

ES6:

let obj = {

    getName(){
        return 'jugal'
    }
}


3. Computed Property Names

Dynamic keys.

let key = 'email'

let obj = {
    [key]: 'abc@gmail.com'
}

console.log(obj)

Output:

{ email: 'abc@gmail.com' }



4. Object Destructuring

Extract values easily.

let obj = {
    name:'jugal',
    age:22
}

let {name, age} = obj

console.log(name)
console.log(age)
5. Default Values in Destructuring
let obj = {
    name:'jugal'
}

let {name, age=20} = obj

console.log(age)

Output:

20
6. Renaming Variables
let obj = {
    name:'jugal'
}

let {name:username} = obj

console.log(username)
7. Nested Destructuring


let obj = {
    user:{
        name:'jugal',
        age:22
    }
}

let {user:{name, age}} = obj

console.log(name)


8. Spread Operator (...)

Clone objects.

let obj1 = {
    name:'jugal'
}

let obj2 = {
    ...obj1
}

console.log(obj2)
9. Merge Objects
let a = {x:1}
let b = {y:2}

let c = {
    ...a,
    ...b
}

console.log(c)
10. Rest Properties

Collect remaining properties.

let obj = {
    name:'jugal',
    age:22,
    city:'Delhi'
}

let {name, ...rest} = obj

console.log(rest)

Output:

{ age:22, city:'Delhi' }
11. Object.keys()

Get all keys.

let obj = {
    name:'jugal',
    age:22
}

console.log(Object.keys(obj))

Output:

['name','age']
12. Object.values()
console.log(Object.values(obj))

Output:

['jugal',22]
13. Object.entries()

Convert into arrays.

console.log(Object.entries(obj))

Output:

[
 ['name','jugal'],
 ['age',22]
]
14. Object.fromEntries()

Reverse of entries.

let arr = [
    ['name','jugal'],
    ['age',22]
]

console.log(Object.fromEntries(arr))
15. Optional Chaining ?.

Safe nested access.

let obj = {}

console.log(obj.user?.name)

No error.

16. Nullish Coalescing ??
let name = null

console.log(name ?? 'default')

Output:

default
17. Object.freeze()

Prevent modifications.

let obj = {
    name:'jugal'
}

Object.freeze(obj)

obj.name = 'aman'

console.log(obj.name)

Still:

jugal
18. Object.seal()

Can modify existing properties only.

let obj = {
    name:'jugal'
}

Object.seal(obj)

obj.name = 'aman'

console.log(obj)
19. Object.assign()

Copy/merge objects.

let a = {x:1}
let b = {y:2}

let c = Object.assign({},a,b)

console.log(c)
20. Dynamic Object Creation
function createUser(key,value){

    return {
        [key]:value
    }
}

console.log(createUser('email','abc@gmail.com'))
21. this Inside Object Methods
let obj = {

    name:'jugal',

    getName(){

        return this.name
    }
}

console.log(obj.getName())
22. Arrow Function Problem in Objects
let obj = {

    name:'jugal',

    getName:()=>{

        return this.name
    }
}

console.log(obj.getName())

Arrow functions do NOT bind object this.

23. Object Iteration
let obj = {
    name:'jugal',
    age:22
}

for(let key in obj){

    console.log(key,obj[key])
}
24. Symbol as Object Key
let id = Symbol()

let obj = {
    [id]:101
}

console.log(obj[id])
25. Deep Clone (Modern)
let obj = {
    name:'jugal'
}

let clone = structuredClone(obj)

console.log(clone)
Most Important Interview Topics

Focus heavily on:

destructuring
spread/rest
optional chaining
computed properties
this
object references
shallow vs deep copy
freeze vs seal
entries/keys/values
object iteration
merge/cloning

These are heavily asked in Node.js and frontend interviews.

let obj={name:'jugal'}

// let obj1={...obj}

let ob1=Object.assign({} , obj)

obj['name']='jugal sharma'

console.log(obj1)
console.log(obj) 

Your code has a variable mistake.

You created:

let ob1 = Object.assign({}, obj)

but later:

console.log(obj1)

obj1 does not exist.

You created:

ob1

not obj1.

Correct Code
let obj = { name:'jugal' }

let obj1 = Object.assign({}, obj)

obj['name'] = 'jugal sharma'

console.log(obj1)

console.log(obj)
Output
{ name: 'jugal' }

{ name: 'jugal sharma' }
Why?

Object.assign({}, obj) creates a shallow copy.

So:

obj1

gets separate memory reference.

Flow

Initially:

obj  → { name:'jugal' }

obj1 → copy of obj

After:

obj['name'] = 'jugal sharma'

only original object changes.

Copied object remains unchanged.

ES6 Alternative (More Common)
let obj1 = { ...obj }

Modern JavaScript usually prefers spread operator.

Important Interview Concept

This is:

Shallow Copy

Works correctly for primitive values.

But nested objects still share references.

Example:

let obj = {
    user:{
        name:'jugal'
    }
}

let obj1 = {...obj}

obj.user.name = 'aman'

console.log(obj1.user.name)

Output:

aman

because nested object reference is shared.

Deep Copy Solution

Modern:

let obj1 = structuredClone(obj)

This creates fully independent nested copy.