const { version } = require("react")

21. hasOwnProperty Trick


let obj = {
    hasOwnProperty:'fake'
}

console.log(obj.hasOwnProperty('x'))

Output:

TypeError

You overwrote method.

22. Safe version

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