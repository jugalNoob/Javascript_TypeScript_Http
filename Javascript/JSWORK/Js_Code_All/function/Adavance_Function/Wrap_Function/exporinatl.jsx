function exporinatt(base=1000 , attemp=5 , max=10000){

    let main=base* Math.pow(2 , attemp)

    let minjitter=Math.min(main , max)

    let rand=Math.floor(Math.random() * minjitter)


    return rand
}



function test(fn ,base=1000 , attemp=5 , max=1000){


    return async function (...args){

        for(let i=0; i<attemp; i++){
        try{
        
            console.log(i)

            return await fn(...args);


        }catch(error){

            let expo=exporinatt()

     await new Promise(resolve => setTimeout(resolve, expo));

            console.log(error.message);
        }
    };
                
        }
}

async function message(){
    if(18 === 18){
        throw new 'error number'
    }
}

const wrap = test(message);

wrap().then(console.log);