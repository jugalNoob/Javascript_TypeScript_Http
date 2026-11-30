function test(fn){
    return async function (...args){

        for(let i=0; i<10; i++){
        try{
        
            console.log(i)

            return await fn(...args);


        }catch(error){

            // await new Promise(resolve => setTimeout(resolve , 2000))

     await new Promise(resolve => setTimeout(resolve, 2000));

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



// const asyncHandler = (fn) => {
//     return async (req, res, next) => {
//         try {
//             await fn(req, res, next);
//         } catch (err) {
//             next(err);
//         }
//     };
// };

