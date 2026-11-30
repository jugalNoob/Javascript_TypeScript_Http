function test(call){

    call()

        console.log('send message your first')
}

function notfi(){
    console.log('send message')
}

test(notfi)


Flow:

parent(child)
     ↓
child function is given to parent
     ↓
parent starts
     ↓
callback()
     ↓
child()

Output:

parent running
child running


Parent function
     │
     │ receives
     ▼
 callback function
     │
     │ stored in parameter
     ▼
 call()
     │
     ▼
 callback runs



 second main ::::::::::::::

 function test(call){
    call()
        console.log('send message your first')
}

function notfi(){
    console.log('send message')
}

test(notfi)


JavaScript enters test():

test()
 │
 ├── console.log("1")
 │
 ├── call()
 │      │
 │      └── notfi()
 │            ↓
 │          console.log("2")
 │
 └── console.log("3")

Output:

1
2
3

When this happens:

call();

JavaScript temporarily goes to the notfi() function:

function notfi() {
    console.log("2");
}

After notfi() finishes, JavaScript comes back to the exact next line in test():

console.log("3");

It does not start test() from the beginning.

Think of it like this
test()
 ↓
line 1
 ↓
call notfi()
 ↓
    notfi()
     ↓
    finish
 ↓
back to test()
 ↓
line after call()

So a callback means:

"Run this function now, and when it finishes, continue from where I called it."

