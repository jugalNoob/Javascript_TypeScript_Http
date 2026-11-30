7. Nested Destructuring


let obj = {
    user:{
        name:'jugal',
        age:22
    }
}

let {user:{name, age}} = obj

console.log(name)




let data=[{name:'jugal' , gender:'male' , age:45} 
, {name:'karan'   , gender:'femal' , age:10}]


   let obj={name:'jugal' , age:45 , 
    address:{arr:[10 , 20 , 30]} } 
   
   const {name , age , gender='mail'
     , address}=obj

   console.log(name)
   console.log(gender)
   console.log(address)