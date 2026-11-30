
// let str='jugalsj'
// let obj={}
// for(let i=0; i<str.length; i++){
//     let data=str[i]


    // obj[data] = (obj[data] || 0) + 1
//     if(obj[data]){
//         obj[data]++
//     }else{
//         obj[data]=1
//     }
// }
// console.log(obj)



console.time('start')
let str = 'jugal'
let map = new Map()

for (let i = 0; i < str.length; i++) {
    let data = str[i]

    if (map.has(data)) {
        map.set(data, map.get(data) + 1)
    } else {
        map.set(data, 1)
    }
}

console.log(map)

console.timeEnd('start')


let ob=ArrayBuffer.from(10)


