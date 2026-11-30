eakMap is similar to Map, but it has special behavior for object keys.

Map
let map = new Map();

let user = { name: "jugal" };

map.set(user, "Admin");

console.log(map.get(user));

Output:

Admin

Memory:

Map
 └── user object -> "Admin"

Even if you do:

user = null;

the object is still stored inside the Map, because Map keeps a strong reference.

WeakMap
let weakMap = new WeakMap();

let user = { name: "jugal" };

weakMap.set(user, "Admin");

console.log(weakMap.get(user));

Output:

Admin

Now:

user = null;

If no other references exist, JavaScript's Garbage Collector can remove the object automatically.

WeakMap
 └── user object -> "Admin"

user = null

Garbage Collector
      ↓
 object removed

This helps prevent memory leaks.

Difference Table