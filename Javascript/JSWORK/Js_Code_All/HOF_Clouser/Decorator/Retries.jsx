function wrap(fn , retries=3){
    return function(...args){
        for(let i=1; i<=retries; i++){
            console.log(`Attempt ${i}`);
            try {
                let result = fn(...args);
                return result; // ✅ STOP after success
            } catch (error) {  
                console.error(error.message);
                if(i === retries) throw error;
            }
        }
    }
}



 function checkValid() {
    let str='xxnx'
    if(str=== 'xxnx'){
        console.log(true)
    }else{
        console.log(false)
    }
}


// function checkValid() {
//     let str = 'xxnx';

//     if(str !== 'valid'){
//         throw new Error("Invalid string");
//     }

//     return true;
// }

const wrapss=wrap(checkValid)
wrapss()