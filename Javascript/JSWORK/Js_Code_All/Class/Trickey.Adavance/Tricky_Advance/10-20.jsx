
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

Memory Trick
obj.getName()
    ↑
Object exists
    ↓
this = obj ✅
getName()
   ↑
No object
   ↓
this lost ❌

That's the main re



12. Fix Using bind


let fn = obj.getName.bind(obj)

console.log(fn())

Output:

jugal


13. Circular Reference Problem#

let obj = {}

obj.self = obj

console.log(JSON.stringify(obj))

Output:

TypeError: circular structure
#


This is a very important JavaScript 
concept called a circular 
reference (or circular object).


Your code:

let obj = {}

obj.self = obj

console.log(JSON.stringify(obj))


Step 1: Create an empty object


let obj = {}

Memory:

obj ---> {}
Step 2: Add a property that points back to itself
obj.self = obj

Now:

obj
 └── self ──► obj

Or visually:

{
  self: <itself>
}

The object contains a reference to itself.

Step 3: JSON.stringify()
JSON.stringify(obj)

JavaScript tries to convert the object into JSON text.

It starts:

{
  "self": {
    ...
  }
}

Then it sees:

obj.self === obj

So it tries to stringify obj again.

Inside that object it finds:

self

which points to the same object.

Then it tries again...

and again...

and again...

This would never end.

Result

JavaScript throws an error:

TypeError: Converting circular structure to JSON

or a similar message depending on the environment.

Why?

Because JSON cannot represent circular references.

Valid JSON must eventually end:

{
  "name": "Jugal"
}

But your object is:

obj
 └── self
      └── self
           └── self
                └── self
                     ...

Infinite loop.

:::::::::::::::::::::::::::::::::::::::::::::



let obj = {

    2:'two',

    1:'one',

    b:'b',

    a:'a'
}

console.log(Object.values(obj))
console.log(Object.keys(obj))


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
