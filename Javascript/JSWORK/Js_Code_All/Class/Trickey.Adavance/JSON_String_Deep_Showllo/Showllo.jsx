let data={name:'xxx' , gender:'male' , age:412}


let spr={...data}

let obj=Object.assign({} , data)


obj.name='jonnysins' 

console.log(obj)
console.log(data)



xcellent question.

Your code:

let data = {
    name: 'xxx',
    gender: 'male',
    age: 412
}

let spr = { ...data }

let obj = Object.assign({}, data)

obj.name = 'jonnysins'

console.log(obj)
console.log(data)

Both spread (...) and Object.assign() create a shallow copy.

For simple objects like this, the result is almost identical.

Spread Operator
let spr = { ...data }

Equivalent to:

let spr = {
    name: data.name,
    gender: data.gender,
    age: data.age
}

Result:

{
  name: 'xxx',
  gender: 'male',
  age: 412
}
Object.assign()
let obj = Object.assign({}, data)

Meaning:

Copy all enumerable properties from data into a new empty object {}.

Result:

{
  name: 'xxx',
  gender: 'male',
  age: 412
}
Why do they look the same?

Because for a plain object:

{
  name: 'xxx',
  gender: 'male',
  age: 412
}

both perform a shallow copy of the first level.

Example with Nested Object
let data = {
    name: 'xxx',
    address: {
        city: 'Srinagar'
    }
};

let spr = { ...data };
let obj = Object.assign({}, data);

console.log(spr.address === data.address);
console.log(obj.address === data.address);

Output:

true
true

Both share the same nested object.

So both are shallow copies.

Key Difference 1: Multiple Sources

Object.assign() can merge many objects.

let a = { x: 1 };
let b = { y: 2 };
let c = { z: 3 };

let result = Object.assign({}, a, b, c);

console.log(result);

Output:

{
  x: 1,
  y: 2,
  z: 3
}

Spread can also do this:

let result = {
    ...a,
    ...b,
    ...c
};
Key Difference 2: Target Object Mutation
let target = { a: 1 };

Object.assign(target, { b: 2 });

console.log(target);

Output:

{
  a: 1,
  b: 2
}

Object.assign() modifies the target object.

Spread always creates a new object:

let result = {
    ...target,
    b: 2
};
Modern JavaScript Recommendation

Most developers prefer:

const copy = { ...data };

because it is shorter and easier to read.

Interview Answer
let copy1 = { ...data };
let copy2 = Object.assign({}, data);

Both:

Create a new object.
Perform a shallow copy.
Share nested object references.
Do not create a deep copy.

Main difference:

... is newer and cleaner syntax.
Object.assign() copies properties into a target object and can mutate that target.

For most Node.js and React codebases today, you'll see:

const copy = { ...data };

much more often than Object.assign({}, data