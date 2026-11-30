let data=[10 , 20 , 30 ,40 , 50 ]

let start=0

let end=data.length-1

let search=30

let post=undefined

while(start <= end){

    let mind=Math.floor((start+end)/2)

    if(data[mind] === search){

        post=data[mind]

        break

    }else if(data[mind] > search){

        start=mind++
        
    }else{
        end=mind--
    }

}

console.log(post)