class Users{
    constructor(ttl=200){
        this.cache=new Map()
        this.ttl=ttl
    }

    fnset(key){
        let obj={name:'jugal' , roll:45 , gender:'male'}
        let date=Date.now()+1000
        this.cache.set(key , {obj,date})

    }

    fnget(key){
        let getuser=this.cache.get(key)
      

        if(!getuser){
            return 'undifend'
        }

        if(Date.now() > getuser.date){

            this.cache.delete(key)
            console.log('cache delete')
            return
        }

        console.log(getuser)
    }

}

let link=new Users(200)
let key=123456
link.fnset(key)
link.fnget(key)


setTimeout(()=>{
    link.fnget(key)
},2000)