// new Promise((res)=>setTimeout(res,1000)

// new Promise((res) => setTimeout(res, 1000));


function test(fn){

    return  async function (){

     for(let i=0; i<5; i++){

        try {
            console.log(i)

            return fn()
            
        } catch (error) {

            console.log(error)

//   new Promise((res)=>setTimeout(res ,1000))


await new Promise((res) => setTimeout(res, 1000));
        }
     }
    }
}


const main=()=>{
   if(18 == 18) throw new Error('check')
}


let start=test(main)
start()