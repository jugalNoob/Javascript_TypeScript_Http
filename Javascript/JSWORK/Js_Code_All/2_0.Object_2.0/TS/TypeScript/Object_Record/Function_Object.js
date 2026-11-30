type po={name:string ,age:number}


function test(name:po){
    return name
}

console.log(test({name:'jugal' , age:45}))

2. Object function :::::::::::::::

type main={name:string}

function test(obj:main):main{

    return obj
}

console.log(test({name:'jugal'}))


3 .Array Object ::::::::::::::::::::

type mains={name:string}

function tests(obj:mains[]):mains[]{

    return obj
}

console.log(tests([{name:'jugal'}]))