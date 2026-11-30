type one={name:string ,age:number}

const user:one={name:'jugal' , age:450}

console.log(user)


:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::

type ones={name:string ,age:number}

const users:ones[]=[{name:'jugal' , age:450}]

console.log(users)

::::::::::::::::::::::::


type arrays=number[]

type org=(string|number )[]

type arr={name:string , age:org}

const op:arr={name:'jugal' , age:[10 , 20 , 30]}
console.log(op)