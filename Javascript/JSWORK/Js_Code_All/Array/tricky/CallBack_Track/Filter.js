console.log('jugal sharma')
1. Check Data exists Are Not 

let data = ['jugal', 'karan', 'jugal'];
let ch = ['xxx' , 'karan'];


let res=data.filter((e)=>(

    ch.includes(e)
))

console.log(res)




let data=[{name:'jugal' ,age:14} ,{name:'kanaka' , age:18} ]

.filter(e=>e.age >= 18)
console.log(data)


2.

let data=[
    {name:'jugal' , status:true , age:18},
    {name:'karan' , status:false , age:20},
    {name:'nikhile' , status:true , age:25}
]

.filter(e=>e.age > 18 && e.status === true )
.reduce((sum,e)=>sum+e.age,0)
console.log(data)
