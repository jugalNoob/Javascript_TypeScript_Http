 Object Length Trick


let obj = {
    a:1,
    b:2
}

console.log(Object.keys(obj).length)

Output:


::: Object value sorts






::::


25. Object.assign Override


let a = {x:1}

let b = {x:2}

console.log(Object.assign(a,b))

Output:

{ x:2 }



26. in Operator


let ob={}


let obj={name:'jugal' , age:undefined}
console.log('age' in obj , 'kio')
console.log('name' in obj)
console.log('name' in ob)

What does in mean?

The in operator checks:

"Does this property exist in the object?"




Output:

true


::::::::::::::-------------------->>




27. HasOwnProperty
console.log(obj.hasOwnProperty('name'))

Output:

true

1. obj.hasOwnProperty()
obj.hasOwnProperty('name')

This method comes from Object.prototype.

JavaScript internally does:

Object.prototype.hasOwnProperty.call(obj, 'name')

It checks whether name is an own property of obj (not inherited).

2. Object.hasOwn()
Object.hasOwn(obj, 'name')

This is a newer static method introduced in modern JavaScript.

It does the same check but is safer.

Why is Object.hasOwn() safer?
Problem 1: Object without prototype
let obj = Object.create(null);

obj.name = 'Jugal';

console.log(obj.hasOwnProperty('name'));

Output:

TypeError: obj.hasOwnProperty is not a function

Because:

Object.create(null)

creates an object with no prototype, so it doesn't inherit hasOwnProperty.

But:

console.log(Object.hasOwn(obj, 'name'));

Output:

true

Works perfectly.

Problem 2: Property shadows method


let obj = {
    hasOwnProperty: 'hello',
    name: 'Jugal'
};

console.log(obj.hasOwnProperty('name'));

Output:

TypeError

Because:

obj.hasOwnProperty

is now a string, not a function.

But:

console.log(Object.hasOwn(obj, 'name'));

Output:

true

Still works.

let obj={name:'jugalsharma'}

console.log(obj.hasOwnProperty('name'))
console.log(Object.hasOwn(obj,'name'))

| Method                       | Checks                                 |
| ---------------------------- | -------------------------------------- |
| `'name' in obj`              | Own property **or inherited property** |
| `obj.hasOwnProperty('name')` | Only own property                      |
| `Object.hasOwn(obj, 'name')` | Only own property (safer)              |




:::::::::::::::::::::::::



let obj = {

    name:'jugal sharma'
}

Object.freeze(obj)

obj['name'] = 'aman'

console.log(obj)
#



::::::::::::::::::::::::::::


let a = {}
let b = {}

console.log(a === b)
console.log(Object.is(a,b))
console.log(Object.is(NaN , NaN))
console.log(NaN == NaN)


Let's go through each line.

let a = {}
let b = {}

console.log(a === b)
console.log(Object.is(a,b))
console.log(Object.is(NaN , NaN))
console.log(NaN == NaN)
1. a === b
console.log(a === b)

Output:

false

Why?

Even though both objects look empty:

{}
{}

they are stored at different memory locations.

Think of it like:

a ---> Object #1
b ---> Object #2

Since the references are different:

a === b

is false.

2. Object.is(a, b)
console.log(Object.is(a,b))

Output:

false

For objects, Object.is() also compares references.

Since:

a !== b

they are different objects.

Example
let a = {}
let b = a

console.log(a === b)
console.log(Object.is(a,b))

Output:

true
true

Because both variables point to the same object.

3. Object.is(NaN, NaN)
console.log(Object.is(NaN, NaN))

Output:

true

This is one of the special features of Object.is().

It considers:

NaN

equal to itself.

4. NaN == NaN
console.log(NaN == NaN)

Output:

false

By JavaScript specification:

NaN == NaN      // false
NaN === NaN     // false

NaN is the only value that is not equal to itself using == or ===.

Interview Comparison

Interview Comparison
Expression	Result
{} === {}	false
Object.is({}, {})	false
NaN === NaN	false
NaN == NaN	false
Object.is(NaN, NaN)	true



Another Important Difference
console.log(+0 === -0)

Output:

true

But:

console.log(Object.is(+0, -0))

Output:

false

So Object.is() differs from === in two special cases:

NaN equals NaN
+0 and -0 are treated as different
Easy Rule
===

→ Strict equality for most cases.

Object.is()

→ Almost the same as ===, except:

Object.is(NaN, NaN) // true
Object.is(+0, -0)   // false

These two exceptions are common JavaScript interview questions