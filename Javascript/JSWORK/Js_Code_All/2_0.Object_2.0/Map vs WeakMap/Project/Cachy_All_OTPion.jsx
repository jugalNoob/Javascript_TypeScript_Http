avaScript Map — Complete Guide

Map is an ES6 data structure used for storing:

key → value

pairs.

Unlike normal objects:

keys can be ANY datatype
insertion order preserved
better for dynamic data
optimized for frequent add/remove
1. Create Map
let data = new Map()

console.log(data)

Output:

Map(0) {}

2. set() → Add Data
let data = new Map()

data.set('name','jugal')

console.log(data)

Output:

Map(1) { 'name' => 'jugal' }

3. Multiple Values

data.set('age',22)

data.set('city','Delhi')


4. get() → Retrieve Value


console.log(data.get('name'))

Output:

jugal

5. has() → Check Key Exists
console.log(data.has('name'))

Output:

true


6. delete() → Remove Key


data.delete('age')

console.log(data)


7. clear() → Remove All


data.clear()

console.log(data)

Output:

Map(0) {}


8. size → Total Entries


console.log(data.size)


9. Any Datatype as Key

Object keys support ONLY string/symbol.

Map supports:

object
array
function
number
boolean


10. Object as Key


let user = {
    id:1
}

let data = new Map()

data.set(user,'admin')

console.log(data.get(user))

Output:

admin

11. Array as Key
let arr = [1,2]

let data = new Map()

data.set(arr,'numbers')

console.log(data.get(arr))
12. Function as Key
function test(){}

let data = new Map()

data.set(test,'hello')

console.log(data.get(test))
13. Iterating Map
let data = new Map()

data.set('name','jugal')
data.set('age',22)

for(let item of data){

    console.log(item)
}

Output:

['name','jugal']
['age',22]
14. Destructuring in Loop


for(let [key,value] of data){

    console.log(key,value)
}


15. keys()


for(let key of data.keys()){

    console.log(key)
}
16. values()
for(let value of data.values()){

    console.log(value)
}
17. entries()
for(let entry of data.entries()){

    console.log(entry)
}

Same as default iterator.

18. Convert Object → Map
let obj = {

    name:'jugal',

    age:22
}

let data = new Map(Object.entries(obj))

console.log(data)
19. Convert Map → Object
let obj = Object.fromEntries(data)

console.log(obj)
20. Spread Map
console.log([...data])

Output:

[
 ['name','jugal'],
 ['age',22]
]
21. Merge MediaCapabilities


let a = new Map([
    ['x',1]
])

let b = new Map([
    ['y',2]
])

let c = new Map([...a,...b])

console.log(c)


22. Duplicate Key Override
let data = new Map()

data.set('name','jugal')

data.set('name','aman')

console.log(data)

Output:

Map(1) { 'name' => 'aman' }


23. Map Preserves Insertion Order
let data = new Map()

data.set(3,'c')
data.set(1,'a')
data.set(2,'b')

console.log(data)

Order preserved.

24. NaN as Key


let data = new Map()

data.set(NaN,'hello')

console.log(data.get(NaN))

Output:

hello
25. Object vs Map Key Difference

Object:

let obj = {}

obj[{}] = 'a'

console.log(obj)

Output:

{ '[object Object]':'a' }

Map:

let map = new Map()

map.set({},'a')

console.log(map)

True object reference preserved.

26. forEach()


data.forEach((value,key)=>{

    console.log(key,value)
})


27. WeakMap

Like Map but:

only object keys
garbage collection friendly
let weak = new WeakMap()
28. Map Reference Equality
let a = {}

let map = new Map()

map.set(a,'hello')

console.log(map.get({}))

Output:

undefined

Different object references.

29. Correct Reference
console.log(map.get(a))

Output:

hello
30. Real Use Cases of Map

Used heavily in:

caching systems
LRU cache
Graph algorithms
frequency counters
socket tracking
session stores
Kafka consumer tracking
in-memory databases
rate limiting
compiler systems


Object vs Map


| Feature             | Object             | Map          |
| ------------------- | ------------------ | ------------ |
| Key Types           | string/symbol      | any datatype |
| Order Guaranteed    | partial            | yes          |
| Performance         | slower large scale | optimized    |
| Iteration           | harder             | easy         |
| Size                | manual             | `.size`      |
| Frequent Add/Delete | not ideal          | excellent    |



Focus heavily on:

set/get
object keys
reference equality
iteration
object ↔ map conversion
map vs object
weakmap
insertion order
duplicate key override