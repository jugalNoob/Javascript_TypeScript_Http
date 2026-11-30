:: Ticky 

let data={name:'jugal'}

const {name:names}=data

console.log(names)




::: Tricky 


let obj={name:'jugal',age:45} 

let ob2={name:'karan',...obj}

console.log(ob2)


1. Duplicate Keys


let obj = {

    name:'jugal',

    name:'aman'
}

console.log(obj.name)

Output:

aman


::: TRICY Dymincal Key 

let key='xxx'

let obj={
    [key]:'watch'
}

console.log(obj)