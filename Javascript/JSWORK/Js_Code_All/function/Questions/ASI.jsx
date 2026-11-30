ASI (Automatic Semicolon Insertion) means:

JavaScript automatically inserts semicolons
 (;) in some places when you don't write them yourself.

Example:

let a = 10
let b = 20

console.log(a + b)

JavaScript treats it as:

let a = 10;
let b = 20;

console.log(a + b);
Why return causes problems

Consider:

function test() {
  return
  {
    name: 'jugal'
  }
}

JavaScript sees:

function test() {
  return;
  {
    name: 'jugal'
  }
}

because ASI inserts a semicolon right after return.

So the function returns:

undefined
Correct way

Put the object on the same line:

function test() {
  return {
    name: 'jugal'
  };
}

Output:

{ name: 'jugal' }
Another ASI Interview Example
let a = 1
let b = 2
[a, b] = [b, a]

This can cause issues because JavaScript may interpret the [ as continuing the previous statement.

Safer:

let a = 1;
let b = 2;

[a, b] = [b, a];
Easy Interview Definition

Automatic Semicolon Insertion (ASI) is a JavaScript feature where the engine automatically adds semicolons in certain places when they are omitted. This can sometimes lead to unexpected behavior, especially with statements like return, break, continue, and throw.

Most famous example:

return
{
  name: 'jugal'
}

returns:

undefined

because ASI converts it to:

return;