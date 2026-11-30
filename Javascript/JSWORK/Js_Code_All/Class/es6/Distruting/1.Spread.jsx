let data={name:'jugal sharma'}

let obj={...data,
  age:45 ,
   gender:45}


console.log(obj)

let obj1={data ,

   age:45 ,

    gender:45} 


console.log(obj1)

:::::::::::::::::::::::::::::::::::::::::::::::


This is a very important JavaScript concept: shallow 
copy vs deep copy.

Your code:

let obj = {

    user: {
      
        age: 20
    }
}

let copy = { ...obj }

copy.user.age = 99

console.log(obj.user.age)

Output:

99

Many beginners expect 20, but get 99.

What's happening?
Original object
obj
{
  user: {
    age: 20
  }
}

The nested object { age: 20 } lives somewhere in memory.

Let's imagine:

obj
 └── user ──► { age: 20 }
Spread operator
let copy = { ...obj }

This creates a new top-level object.

But it does not create a new nested user object.

Memory looks like:

obj
 └── user ──► { age: 20 }

copy
 └── user ──► { age: 20 }

Both obj.user and copy.user point to the same nested object.

Changing nested data
copy.user.age = 99

You are modifying the shared nested object:

{ age: 99 }

Now:

obj
 └── user ──► { age: 99 }

copy
 └── user ──► { age: 99 }

Therefore:

console.log(obj.user.age)

Output:

99
Proof
console.log(obj.user === copy.user);

Output:

true

They reference the same object.

:::::::::::::::::::::::::::::::


24. Spread Override


let a = {name:'jugal'}

let b = {
    ...a,
    name:'aman'
}

console.log(b)

Output:

{ name:'aman' }

Last value overrides.

