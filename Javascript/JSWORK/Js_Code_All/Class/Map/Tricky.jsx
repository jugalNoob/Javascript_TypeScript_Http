
let data = new Map();

data.set(1, "One");
data.set("1", "String One");

console.log(data.get(1));
console.log(data.get("1"));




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


es. Map can use objects as keys. This is one of the biggest differences between Map and a normal JavaScript object.

Example
let map = new Map();

map.set({}, "a");

console.log(map);

Output (similar to):

Map(1) {
  {} => 'a'
}

The key is the object {}, and the value is "a".


24. NaN as Key

let data=new Map()
data.set(null , 'akhile')
data.set(NaN , 'jugal')
console.log(data.get(NaN))
console.log(data.get(null))
What is a Map?

A Map stores key → value pairs.

Think of it like a dictionary.

Key      → Value
------------------------
null     → akhile
NaN      → jugal
Step 1
data.set(null, "akhile");

This creates:

Map
┌───────────────┐
│ null → akhile │
└───────────────┘
Step 2
data.set(NaN, "jugal");

Now the map becomes:

Map
┌────────────────┐
│ null → akhile  │
│ NaN  → jugal   │
└────────────────┘
Step 3
data.get(NaN);

JavaScript looks for the key NaN.

It finds:

NaN → jugal

So it returns:

jugal




23. Map Preserves Insertion Order
let data = new Map()

data.set(3,'c')
data.set(1,'a')
data.set(2,'b')

console.log(data)



22. Duplicate Key Override
let data = new Map()

data.set('name','jugal')

data.set('name','aman')

console.log(data)

Output:

Map(1) { 'name' => 'aman' }


21. Merge MediaCapabilities


let a = new Map([
    ['x',1]
])

let b = new Map([
    ['y',2]
])

let c = new Map([...a,...b])

console.log(c)
