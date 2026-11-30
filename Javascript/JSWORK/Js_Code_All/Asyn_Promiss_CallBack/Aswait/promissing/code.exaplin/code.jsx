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



test()
.then((result)=>{
console.log(result)
return test1()

}).then((result)=>{
console.log(result)
}).catch((err)=>{
console.log(err)
})




:::::::::::::::::: ---------------------------->>>

