3 . ::::::::::::::::::::::::::

let data='jugal sharma lion'
let re=data.split(' ')
let cn=re[Math.floor(re.length/2)]
console.log(cn)


let op=cn.split('').reverse().join('')
console.log(op)




2 .. :::::::::::::::::::


let data='jugal sharma lion'

let op=['jugal' , 'sharma' ]

let result=data.split(' ')



let fl=result.filter((e)=>{
    return op.includes(e)
})

console.log(fl)





// console.log(data.split(' ')[0])
// console.log(data.split(' ' ,1))



2 . Check Tring Number cneter ::::::::


let data='jugal sharma lion'
let re=data.split(' ')
console.log(re[Math.floor(re.length/2)])

let dat=[10 , 20 , 30]
console.log(dat[Math.floor(dat.length/2)])