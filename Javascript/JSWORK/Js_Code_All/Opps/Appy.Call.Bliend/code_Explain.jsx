let obj={
    name:'jugal',
    age:45
}


function test(){

    return this.age
}


console.log(test.apply(obj , 'jugal'))
