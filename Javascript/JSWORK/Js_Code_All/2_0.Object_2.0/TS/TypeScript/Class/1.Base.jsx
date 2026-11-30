class MAIN{
    name:string
    num:number

    constructor(name:string , num:number){

        this.name=name
        this.num=num
    }

    one(){
        console.log(this.name)
    }
}

const o=new MAIN('jugal' , 45)
o.one()
console.log(o)