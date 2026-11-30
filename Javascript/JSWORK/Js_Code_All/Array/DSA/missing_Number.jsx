function findMissingNumber(num) {

    debugger;

    let missing = num.length;
    console.log(missing)

    for (let i = 0; i < num.length; i++) {
        missing += i - num[i];
    }

    return missing;
}


:::::::::::::::::::::::::::::::::::::::::::::::::::::::::


let data=[0 , 1 , 3]

function missing(data){

    let sum=0

    for(let i=0; i<data.length; i++){

        sum+=data[i]
    }

    return data.length*(data.length+1)/2-sum
}

console.log(missing(data))