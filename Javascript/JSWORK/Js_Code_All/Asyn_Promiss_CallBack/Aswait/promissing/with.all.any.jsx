const test=()=>new Promise((res,rej)=>{

    let age=18
    if(age > 19){
        res(age)
    }else{
        rej('error')
    }
})

const test1=()=>new Promise((res,rej)=>{

    let age=18
    if(age > 17){
        res(age)
    }else{
        rej('error')
    }
})





Promise.any([test() , test1()]).then((result) => {
    console.log(result)
}).catch((err) => {
   console.log(err) 
});
.then(), .catch(), .finally()

Promise.resolve() / Promise.reject()

Promise.all() → all must succeed

Promise.allSettled() → wait for all, succeed or fail

Promise.race() → first to settle wins

Promise.any() → first success wins