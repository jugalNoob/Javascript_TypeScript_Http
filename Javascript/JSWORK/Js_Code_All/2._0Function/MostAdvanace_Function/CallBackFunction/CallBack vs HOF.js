return function() {
    return fn();
}

is to create a new function that you can run later.

Let's see what happens without it and with it.

1. If you DON'T return a function
function hof(fn) {
    fn();
}

function message() {
    console.log("messagesend");
}

hof(message);

When you do:

hof(message);

message() runs immediately.

hof(message)
    ↓
fn()
    ↓
message()
    ↓
messagesend

There is no new function to save.

2. When you return function
function hof(fn) {
    return function() {
        return fn();
    }
}

Now:

let io = hof(message);

hof() does not execute message immediately.

Instead, it creates and returns a new function:

hof(message)
     ↓
creates new function
     ↓
returns it
     ↓
io stores it

So:

io();

later runs that returned function.

And inside that returned function:

fn();

runs message().

Why is this useful?

Because now you can control when message runs.

let io = hof(message);

// do something else...

io(); // run message now

You can even run it multiple times:

io();
io();
io();

Output:

messagesend
messagesend
messagesend
The main idea
WITHOUT return function:
hof(message)
     ↓
message runs immediately


WITH return function:
hof(message)
     ↓
new function created
     ↓
stored in io
     ↓
io() → message runs

So:

return function is used when you want the HOF to create and give you a new function that can be executed later.