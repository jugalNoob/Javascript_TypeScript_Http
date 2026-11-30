| Code Part    | Type                  |
| ------------ | --------------------- |
| `callback`   | Parameter             |
| `delay`      | Parameter             |
| `() => {}`   | Argument (Function)   |
| `2000`       | Argument (Number)     |
| `setTimeout` | Higher-Order Function |
| `() => {}`   | Callback Function     |



setTimeout(()=>{

})

Visual Memory Trick
Definition

setTimeout(callback, delay)
            ▲         ▲
            │         │
        Parameters


Call

setTimeout(() => {}, 2000)
             ▲         ▲
             │         │
         Arguments

So in your example, there are 2 arguments:

setTimeout(
    () => {}, // Argument #1 (callback function)
    2000      // Argument #2 (delay)
);

and they are received by the parameters:

function setTimeout(callback, delay) {


setTimeout(() => {

    console.log('jugal');

}, 2000);

setTimeout is a Higher-Order 
Function (HOF) because it receives
 another function as an argument.

Breakdown


setTimeout(
    () => {
        console.log('jugal');
    },
    2000
);
Argument 1 → Function
Argument 2 → Delay
What is the Callback?
() => {
    console.log('jugal');
}

This function is passed into setTimeout.

Arrow Function
      │
      ▼
Passed To setTimeout
      │
      ▼
Callback Function



Why is setTimeout a Higher-Order Function?

Because it accepts a function parameter.

Think of its simplified implementation:

function setTimeout(callback, delay) {

}
callback
   ▲
   │
Function Parameter

Rule:

Accepts Function?
      │
      ▼
YES
      │
      ▼
Higher-Order Function
Visual Flow
setTimeout(
    callback,
    2000
)

      │
      ▼

Store Callback

      │
      ▼

Wait 2 Seconds

      │
      ▼

Execute Callback

      │
      ▼

console.log("jugal")

Output after 2 seconds:

jugal
Classification
setTimeout(() => {
    console.log('jugal');
}, 2000);
setTimeout
    │
    ▼
Higher-Order Function

() => {
   console.log('jugal')
}
    │
    ▼
Callback Function
Compare with Your Previous Example
test(test1);
test  → HOF
test1 → Callback

and

setTimeout(() => {
    console.log('jugal');
}, 2000);
setTimeout → HOF
Arrow Function → Callback

Same concept:

Higher-Order Function
         │
         ▼
Receives Callback Function
         │
         ▼
Executes Callback Later

That's why interviewers often use setTimeout, map, filter, and forEach as common examples of Higher-Order Functions