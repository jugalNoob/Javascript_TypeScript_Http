type one={
    name:string
}

type two={
    age:number
}

type combina=one & two 

const obj:combina={name:'jugak' ,age:42}

console.log(obj)