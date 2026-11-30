let data = [1 , 2 , 2 , 3,3];

function checkelelemnt(data){

    let count=0

    let currt=null

    for(let i in data){

        if(count === 0){

            count=1
            currt=data[i]


        }else if(data[i] === currt){
            count++
        }else{
            count--
        }

    }


    return currt
}

console.log(checkelelemnt(data))


    // Phase 2: Verify (very important!)
    count = 0;

    
    for (let num of nums) {
        if (num === candidate) {
            count++;
        }
    }

    if (count > nums.length / 2) {
        return candidate;
    }

    return null;   // or -1, or throw error — depending on problem
}



⚠️ IMPORTANT NOTE
