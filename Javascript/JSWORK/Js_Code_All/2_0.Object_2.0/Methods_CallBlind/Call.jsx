let data={
  name:'jugal',
  age:45,
  gender:'male'
}


let obj={
  name:'anku',
  age:18,
  gender:'male'
}




let ob={
  name:'kankia',
  age:20,
  gender:'male'
}



function test(){

 if(this.age > 18){

  return this
 }
}


console.log(test.call(data))

console.log(test.call(obj))

console.log(test.call(ob))