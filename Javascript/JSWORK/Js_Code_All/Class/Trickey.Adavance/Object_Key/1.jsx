obj.name       // dot notation
obj['name']    // bracket notation

obj[key]       // computed property

let sym = Symbol();

obj[sym] = 101 // Symbol key



Yes. These are very important JavaScript object key concepts.

1. Dynamic Property Assignment
let data = {}

data['name'] = 'jugalsharma'

console.log(data)

Output:

{
  name: 'jugalsharma'
}

Here:

data['name']

means create/update a property named "name".

Equivalent to:

data.name = 'jugalsharma'




2. Computed Property Names


let keys = 'email'

let obj = {
    [keys]: 'email@gmail.com'
}

console.log(obj)



Output:

{
  email: 'email@gmail.com'
}
How it works

Without brackets:

let obj = {
    keys: 'abc'
}

Output:

{
  keys: 'abc'
}

JavaScript treats "keys" literally.



:::::Sysmbole id ::::::::::::::


3. Symbol as Object Key (Important Interview Topic)
let id = Symbol();

let obj = {
    [id]: 101
};

console.log(obj[id]);

Output:

101
Why use [id]?

Because:

let id = Symbol();

creates a unique Symbol value.

Example:

let id = Symbol();

let obj = {
    id: 101
};

console.log(obj.id);

Output:

101

Here the key is the string "id".

But:

let id = Symbol();

let obj = {
    [id]: 101
};

The key is the Symbol itself, not the string "id".

Symbol Keys Are Unique
let id1 = Symbol();
let id2 = Symbol();

console.log(id1 === id2);

Output:

false

Even if they look identical, every Symbol is unique.