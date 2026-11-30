type pos={name:string ,age:number}

type ras=Record<string  ,string>

const io:ras={name:'jugal'}
console.log(io)


2 . Partial

type poss={name:string ,age:number}

type ma=Partial<poss>

const io:poss={name:'jugal'}
console.log(io)


3.Pick :::

type posss={name:string ,age:number}

type mas=Pick<poss , 'name'>

const ios:mas={name:'jugal' ,age:45}
console.log(ios)

4. Omit :::
type posss={name:string ,age:number}
type mas=Omit<poss , 'name'>
const ios:mas={name:'jugal' ,age:45}
console.log(ios)


5. ReadMe === 

type possss={readonly name:string ,age:number}


console.log(ios)