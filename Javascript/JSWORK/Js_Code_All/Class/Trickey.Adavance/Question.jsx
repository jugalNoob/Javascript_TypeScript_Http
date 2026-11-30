. Object Key String Conversion
let obj = {}

obj[{}] = 'jugal'

console.log(obj)

Output:

{ '[object Object]': 'jugal' }

Why?

Object keys become strings internally.

2. Multiple Object Keys Collision
let obj = {}

obj[{}] = 'first'

obj[{}] = 'second'

console.log(obj)

Output:

{ '[object Object]': 'second' }

Both objects converted to same string.

3. Symbol Prevents Collision
let obj = {}

let a = Symbol()
let b = Symbol()

obj[a] = 'first'
obj[b] = 'second'

console.log(obj[a])

Output:

first

Symbols are unique.

4. Reference Equality Trap
let a = {x:1}

let b = {x:1}

console.log(a == b)
console.log(a === b)

Output:

false
false

Objects compare by reference, not value.

5. Mutating const Object


const obj = {
    name:'jugal'
}

obj.name = 'aman'

console.log(obj)

Output:

{ name:'aman' }

const prevents reassignment, not mutation.

6. Reassigning const Object


const obj = {}

obj = {}

Output:

TypeError


7. Nested Freeze Problem
let obj = {

    user:{
        name:'jugal'
    }
}

Object.freeze(obj)

obj.user.name = 'aman'

console.log(obj.user.name)

Output:

aman

freeze() is shallow.


Your Code
let obj = {

    user:{
        name:'jugal sharma'
    }
}

Object.freeze(obj.user)

Object.freeze(obj)

obj.user.name = 'jugal'

console.log(obj)
Output
{
   user:{
      name:'jugal sharma'
   }
}

The value does NOT change.

Why?

You froze BOTH:

Object.freeze(obj.user)

and:

Object.freeze(obj)

So:

outer object frozen
inner object also frozen
Important Understanding
Without Inner Freeze

Example:

let obj = {

    user:{
        name:'jugal'
    }
}

Object.freeze(obj)

obj.user.name = 'aman'

console.log(obj.user.name)

Output:

aman

because only outer object frozen.

Nested object still mutable.

With Inner Freeze

Now:

Object.freeze(obj.user)

also freezes nested object.

So mutation blocked.





let obj = {

    name:'jugal sharma'
}

Object.freeze(obj)

obj['name'] = 'aman'

console.log(obj)



8. Deep Clone JSON Problem


let obj = {

    date:new Date(),

    sayHi(){
        console.log('hi')
    }
}

let copy = JSON.parse(JSON.stringify(obj))

console.log(copy)

Methods disappear.

Date becomes string.




9. this Lost in Callback


let obj = {

    name:'jugal',

    getName(){

        setTimeout(function(){

            console.log(this.name)

        },1000)
    }
}

obj.getName()

Output:

undefined

this changed inside regular function.

10. Fix with Arrow Function
let obj = {

    name:'jugal',

    getName(){

        setTimeout(() => {

            console.log(this.name)

        },1000)
    }
}

obj.getName()

Output:

jugal

Arrow function inherits outer this.

11. Destructuring Loses this
let obj = {

    name:'jugal',

    getName(){

        return this.name
    }
}

let {getName} = obj

console.log(getName())

Output:

undefined

Method detached from object.

12. Fix Using bind
let fn = obj.getName.bind(obj)

console.log(fn())

Output:

jugal
13. Circular Reference Problem
let obj = {}

obj.self = obj

console.log(JSON.stringify(obj))

Output:

TypeError: circular structure




15. delete vs undefined
let obj = {
    name:'jugal'
}

obj.name = undefined

console.log('name' in obj)

Output:

true

Property still exists.

16. Real Delete


delete obj.name

console.log('name' in obj)

Output:

false
17. Spread Copy and Nested Mutation
//#endregion

let obj = {

    user:{
        age:20
    }
}

let copy = {...obj}

copy.user.age = 99

console.log(obj.user.age)

Output:

99

Again shallow copy trap.

18. Function as Object
function test(){}

test.name = 'jugal'

console.log(test.name)

Output:

jugal

Functions are objects in JavaScript.

19. Array Is Also Object
let arr = []

console.log(typeof arr)

Output:

object
20. Prototype Property Lookup
let obj = {}

console.log(obj.toString)

Output:

[Function: toString]

Inherited from prototype chain.

21. hasOwnProperty Trick
let obj = {
    hasOwnProperty:'fake'
}

console.log(obj.hasOwnProperty('x'))

Output:

TypeError

You overwrote method.

22. Safe Version
console.log(
    Object.prototype.hasOwnProperty.call(obj,'x')
)
23. Object Mutation During Iteration
let obj = {
    a:1,
    b:2
}

for(let key in obj){

    delete obj[key]
}

console.log(obj)

Output:

{}
24. Getter Property
let obj = {

    first:'jugal',

    last:'sharma',

    get fullname(){

        return this.first + ' ' + this.last
    }
}

console.log(obj.fullname)

Output:

jugal sharma

Accessed like property, not function.

25. Setter Property
let obj = {

    set username(value){

        this.name = value
    }
}

obj.username = 'jugal'

console.log(obj.name)

Output:

jugal
26. Object.preventExtensions()
let obj = {}

Object.preventExtensions(obj)

obj.name = 'jugal'

console.log(obj)

Output:

{}

No new properties allowed.

27. Object.is() Trick
console.log(Object.is(NaN,NaN))

Output:

true

Unlike ===.

28. +0 vs -0
console.log(+0 === -0)

console.log(Object.is(+0,-0))

Output:

true
false
29. Prototype Pollution Example
Object.prototype.hack = 'danger'

let obj = {}

console.log(obj.hack)

Output:

danger

Dangerous in production systems.

30. for...in Includes Prototype Properties
for(let key in obj){

    console.log(key)
}

Can include inherited properties.