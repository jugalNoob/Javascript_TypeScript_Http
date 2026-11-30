
12. Seal Object


let obj = {
    name:'jugal'
}

Object.seal(obj)

obj.name = 'aman'

delete obj.name

console.log(obj)

Output:

{ name:'aman' }

Can modify existing keys only.


::::::::::::::::::::::::::::::::::


11. Freeze Object
let obj = {
    name:'jugal'
}

Object.freeze(obj)

obj.name = 'aman'

console.log(obj.name)

Output:

jugal

Cannot modify.



::::::::::::::::::::::::::::::


let obj = { name:'jugal' }

let obj1 = Object.assign({}, obj)

obj['name'] = 'jugal sharma'

console.log(obj1)

console.log(obj)


