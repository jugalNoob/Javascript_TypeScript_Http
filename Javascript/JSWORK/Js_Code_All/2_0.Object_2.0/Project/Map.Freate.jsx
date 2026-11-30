let data = [10,20,10,30,20,10]

let map = new Map()

for(let item of data){

    map.set(item,(map.get(item) || 0) + 1
    )
}

console.log(map)




let data = [10,20,10,30,20,10]


let array=[]
let obj={}

function maoloop(data){


    for(let i=0; i<data.length; i++){

        let str=data[i]

        if(obj[str] === undefined){

            obj[str]=1
        }else{
 obj[str]++
            if(obj[str] === 2){

                array.push(str)
            }         
        }
    }

return obj
}

console.log(maoloop(data))
console.log(array)




let data = [10,20,10,30,20,10]

let freq = {}

let duplicates = []

for(let item of data){

    freq[item] = (freq[item] || 0) + 1

    if(freq[item] === 2){

        duplicates.push(item)
    }
}

console.log(freq)

console.log(duplicates)