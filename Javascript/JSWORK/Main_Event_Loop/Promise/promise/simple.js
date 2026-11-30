const test=()=>new Promise((res,rej)=>{

    let a=18
    if(a>18){
        res(a)
    }else{
        rej('error')
    }
}).then((result) => {
    console.log(result)
}).catch((err) => {
console.log(err)    
});


const test = () =>
  new Promise((res, rej) => {
    let a = 18;

    if (a > 18) {
      res(a);
    } else {
      rej("error");
    }
  })
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  });

test(); // add this

Second, because:

a = 18

18 > 18
   ↓
 false

JavaScript executes:

rej("error")

not:

res(18)   ❌

So your corrected ASCII design should be:

                     GLOBAL EXECUTION
+--------------------------------------------------+
| Memory Phase          | Code Phase               |
|-----------------------|--------------------------|
| test =                | test = arrow function    |
| <uninitialized>       |                          |
|       TDZ             | test()                   |
+-----------------------+------------|-------------+
                                     |
                                     v
                              Promise created
                                     |
                                     v
                                  a = 18
                                     |
                                     v
                                a > 18 ?
                                  /     \
                              true       false
                               |           |
                            res(18)    rej("error")
                                           |
                                           v
                                      Promise
                                      REJECTED
                                           |
                                           v
                                  .then() skipped
                                           |
                                           v
+--------------------------------------------------+
|                MICROTASK QUEUE                   |
|--------------------------------------------------|
| catch((err) => console.log(err))                 |
+--------------------------------------------------+
                         |
                         | Call Stack becomes empty
                         v
                    Event Loop
                         |
                         v
              moves catch callback
              to the Call Stack
                         |
                         v
                  console.log(err)
                         |
                         v
                       error

And your bottom boxes should be:

+----------------------------------------+
| Microtask Queue                        |
| Promise .then / .catch / .finally      |
+----------------------------------------+

+----------------------------------------+
| Macrotask Queue                        |
| setTimeout / setInterval / events      |
+----------------------------------------+