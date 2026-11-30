function paldrome(data){

    let start=0

    let end=data.length-1 

    let result=false


    while(start < end){

        if(data[start] !== data[end]){

            return result
        }

        start++

        end--
    }

    return true
}


console.log(paldrome('levell'))