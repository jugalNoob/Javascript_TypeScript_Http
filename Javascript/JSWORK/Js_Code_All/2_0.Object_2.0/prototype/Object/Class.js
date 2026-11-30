class TEST{

    constructor(name,age){
        this.name=name
        this.age=age
    }


}


Object.prototype.main=function(){
    return [this.name , this.age]
}

let like=new TEST('jugal sharma' , 45)

console.log(like.main()[0].toUpperCase())

