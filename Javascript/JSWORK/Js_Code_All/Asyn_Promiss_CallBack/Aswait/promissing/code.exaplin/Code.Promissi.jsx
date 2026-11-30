const test=()=>new Promise((res,rej)=>{

    let age=18
    if(age > 17){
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



async function main() {
    try {
      

        let ui = await Promise.all([test(), test1()]);

        console.log(ui);
    } catch (error) {
        console.log(error);
    }
}

main();


console.log('jugal')
