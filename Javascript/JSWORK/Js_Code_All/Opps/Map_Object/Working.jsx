Step 1
let set = new Map();

Creates an empty Map.

Map(0) {}

Think:

Map
┌─────┬───────┐
│ Key │ Value │
└─────┴───────┘
Step 2
let key = 12345;

A variable holding the key.

key = 12345
Step 3
let obj = {
  name: 'jugal',
  email: 'email@gmail.com'
};

Object value.

obj
{
  name: "jugal",
  email: "email@gmail.com"
}
Step 4
set.set(key, obj);

Store key-value pair.

Map
┌───────┬─────────────────────────┐
│12345  │ {name,email}            │
└───────┴─────────────────────────┘
Step 5
console.log(set.set(key, obj));

set() returns the Map itself.

Output:

Map(1) {
  12345 => {
    name: 'jugal',
    email: 'email@gmail.com'
  }
}
Step 6
console.log(set.has(key));

Checks if key exists.

Output:

true

Because key 12345 is present.

Step 7
console.log(set.get(key));

Fetch value using key.

Output:

{
  name: 'jugal',
  email: 'email@gmail.com'
}
Step 8
let value = set.get(key);

Now:

value
{
  name: "jugal",
  email: "email@gmail.com"
}
Step 9

Your code:

console.log(value.object.name)

❌ Wrong

Because value does not contain object.

Actual structure:

value = {
  name:'jugal',
  email:'email@gmail.com'
}

Correct:

console.log(value.name);

Output:

jugal
Step 10

Your code:

console.log(data.entries([value]))

❌ Wrong

There is no variable called data.

Correct:

console.log(set.entries());

Output:

[Map Entries] {
  [12345, { name:'jugal', email:'email@gmail.com' }]
}

entries() returns an iterator.

Using entries()
for(let [key, value] of set.entries()){
    console.log(key, value);
}

Output:

12345 {
  name: 'jugal',
  email: 'email@gmail.com'
}
Step 11
console.log(set.keys().next().value);

Explanation:

set.keys()

returns iterator:

Map Iterator {12345}

Then:

.next()

returns:

{
  value: 12345,
  done: false
}

Then:

.value

returns:

12345

Output:

12345
Step 12
console.log(Object.entries(set.get(key)));

First:

set.get(key)

returns:

{
  name:'jugal',
  email:'email@gmail.com'
}

Then:

Object.entries()

converts object into array of key-value pairs.

Output:

[
  ['name', 'jugal'],
  ['email', 'email@gmail.com']
]
Interview Trick
Object vs Map
let obj = {};
obj[123] = "hello";

let map = new Map();
map.set(123, "hello");

Difference:

obj[123]

Key becomes string:

"123"

But Map keeps original type:

123 (number)
Map can use object as key
let user = { id: 1 };

let map = new Map();

map.set(user, "Admin");

console.log(map.get(user));

Output:

Admin

Objects cannot safely do this, but Map is designed for it.

Memory View
Map
│
├── 12345
│     └── {
│          name:'jugal',
│          email:'email@gmail.com'
│         }
│
└── get(12345)
      ↓
      object

For interviews, remember the 5 most-used Map methods:

map.set(key, value)
map.get(key)
map.has(key)
map.delete(key)
map.clear()

And iteration:

map.keys()
map.values()
map.entries()
for...of