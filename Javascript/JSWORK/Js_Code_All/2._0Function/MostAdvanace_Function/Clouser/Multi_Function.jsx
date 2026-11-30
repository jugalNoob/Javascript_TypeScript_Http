
// i know inner varibale use outer var 
//send i am create a sparated function 
//but same x same outer var 

function test(){
    let x=0
    return {
        pules: function(){
            return ++x
        },
   mines: function(){
           return x--
        },
    }
}


let first=test()
console.log(first.pules())
console.log(first.pules())
console.log(first.mines())
console.log(first.mines())
console.log(first.pules())



1. let first = test()

When you call:

let first = test();

test() creates:

x = 0

and returns:

first
  ↓
{
   pules: function() { ++x },
   mines: function() { x-- }
}

The important part:

x is not destroyed when test() finishes.

Why?

Because pules() and mines() still remember the x from their outer function.

That's a closure.

2. First call
console.log(first.pules());

pules() does:

++x

++x means:

Increase first, then return.

So:

x = 0
++x
x = 1
return 1

Output:

1
3. Second pules()
console.log(first.pules());

Current:

x = 1

Then:

++x

becomes:

x = 2
return 2

Output:

2
4. First mines()
console.log(first.mines());

Your code:

return x--;

x-- means:

Return the current value first, THEN decrease it.

Current:

x = 2

So:

return 2
then x becomes 1

Output:

2

After the call:

x = 1
5. Second mines()

Current:

x = 1
x--

returns 1, then decreases:

return 1
x = 0

Output:

1
6. Last pules()

Current:

x = 0
++x

increments first:

x = 1
return 1

Output:

1
Final output
1
2
2
1
1
Why is this a closure?

Think of it like this:

test()
 │
 ├── x = 0  ← private variable
 │
 ├── pules() ───────┐
 │                  │
 └── mines() ───────┤
                    │
                    ↓
                 remember x

Both functions have access to the same x.

That's why:

first.pules()

changes x, and then:

first.mines()

sees the changed value.

Very important: same x

You might think:

pules → its own x
mines → its own x

❌ No.

They share:

        x = 0
       /     \
  pules()   mines()

Both functions close over the same variable.

And if you create another test()?

This is where closures become even more interesting:

let first = test();
let second = test();

Now there are two different x variables:

first
  ↓
x = 0

second
  ↓
x = 0

Changing first does not affect second.

console.log(first.pules());  // 1
console.log(first.pules());  // 2

console.log(second.pules()); // 1

So a closure lets you create a kind of private state in JavaScript.