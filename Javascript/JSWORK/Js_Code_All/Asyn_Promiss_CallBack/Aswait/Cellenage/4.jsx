
Promise.allSettled([test , test1 , test2]).then((result)=>{

    console.log(result)
}).catch((err)=>{
console.log(err)
})



Promise.resolve(test).then((result) => {
    
    console.log(result)
}).catch((err) => {
    
    console.log(err)
});



🧠 Actual execution order
1. Promise.resolve().then()  ✅ runs first
2. Promise.allSettled().then() ✅ runs after


| Type                   | Queue                                     | Priority |
| ---------------------- | ----------------------------------------- | -------- |
| Promise.resolve().then | Microtask                                 | High ⚡   |
| Promise.allSettled     | Microtask (after processing all promises) | Later    |



| Code                   | Behavior               |
| ---------------------- | ---------------------- |
| Promise.resolve().then | immediate microtask    |
| Promise.allSettled     | waits for all promises |
