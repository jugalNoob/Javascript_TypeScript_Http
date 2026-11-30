class USERS{
    constructor(name,balanace){
     
        this.name=name
           this.balanace=balanace 
    }

    userInfo(){
        console.log(this.name , this.balanace)
    }

}


class cache extends USERS{

    constructor(name , balanace  , age){
        super(name , balanace)

        this.age=age
    }

}

let link=new cache('jugal'  , 100 , 45)
link.userInfo()
console.log(link)
