let data=[10 , 20 , 30 , 40 , 50]


let start=0

let end=data.length-1


while(start < end){

    [data[start] ,data[end]]=[data[end] ,data[start]]

    start++
    end--
}

console.log(data)