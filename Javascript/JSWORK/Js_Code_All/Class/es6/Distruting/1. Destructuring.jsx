| Code                  | Meaning                                   |
| --------------------- | ----------------------------------------- |
| `let {} = data`       | Empty destructuring, no variables created |
| `const {} = data`     | Same behavior, no variables created       |
| `let {name} = data`   | Creates mutable variable `name`           |
| `const {name} = data` | Creates immutable variable `name`         |


::::::::::::::::::::::::::::::::::::::::::::::::::

const data = {
    name: 'xxx',
    age: 415,
    gender: 'gay'
}

Destructuring:

let { name, age } = data;

JavaScript internally does:

let name = data.name;
let age = data.age;
school = data.key.school;
Now:

console.log(name);

Output:

xxx


:::::::::::::::::::::::::::::::::::


let data={name:'jugal sharma' , 
     gender:'male' , 
     key:{school:'KVS'}}


let {name , gender , 
    age=100,
    key,
   key:{school}}= data

console.log(name)
console.log(age)
console.log(key)
console.log(school)




11. Destructuring Loses this
let obj = {

    name:'jugal',

    getName(){

        return this.name
    }
}

let {getName} = obj

console.log(getName())



:::::::::::::::::::::::::::

30:::

let obj={}

let {name:{}={} }=obj

console.log(name)


If nested objects may not exist:

let obj = {};

let { user: { name } = {} } = obj;

console.log(name);

Output:

undefined

No error.


::::::::::::::::::::::::::::::::::::


13. Nested Destructuring


let obj = {

    user:{
        name:'jugal'
    }
}

let {user:{name}} = obj

console.log(name)

Output:

jugal

::::::::::::::::::::::::::::::::::::


let obj={
name:'jugal',
email:'email@gmailcom'
}


const {name , email , roll=20}=obj

console.log(name , email , roll)


::::::::::::::::::::::::::::::::::::::::::::::



Let's look at both cases carefully.

Example 1
let obj = {};

let { name } = obj;

console.log(name);
What is happening?

This is object destructuring.

let { name } = obj;

means:

let name = obj.name;

Since obj is empty:

{}

there is no name property.

So:

obj.name

is:

undefined

Output:

undefined
Example 2


let obj = {};

let { user: { name } } = obj;

This means:

let name = obj.user.name;

JavaScript first tries:

obj.user

But:

obj = {}

So:

obj.user

is:

undefined

Now JavaScript tries:

undefined.name

which causes an error.

Error:

TypeError: Cannot destructure property


 'name' of 'obj.user' as it is undefined

Working Example


let obj = {

    user: {

        name: 'Jugal'

    }
};

let { user: { name } } = obj;

console.log(name);

Output:

Jugal

How JavaScript reads it

obj.user.name

↓

Jugal

↓

let name = 'Jugal';