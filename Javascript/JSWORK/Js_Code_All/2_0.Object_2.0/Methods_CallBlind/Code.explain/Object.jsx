let data={name:'jugal' , gender:'male' , age:45}

let data1={name:'karan' , gender:'male' , age:18} 



function getuser( info){

    if(this.age > 18)
    return this.name + info
}

console.log(getuser.apply(data , ['users']))
console.log(getuser.call(data1 , 'users'))