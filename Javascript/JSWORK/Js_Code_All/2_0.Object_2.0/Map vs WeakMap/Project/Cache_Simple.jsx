class CACHE{

    constructor(ttl=2000){
        this.cache=new Map()
        this.ttl=ttl
    }

    setCache(key){

        let object={name:'jugal' , age:45 , email:'xxx@gnmailci'}

        let date=Date.now()+this.ttl
        this.cache.set(key , {object ,date })
    }


    getCache(key){

let get=this.cache.get(key)
if(!get)return undefined

if(Date.now() > get.date){
    console.log('cache expire')
    this.cache.clear(key)
    return
}

console.log(get)
    }


    cacheClear(key){

        if(!key)return 'key not exist'

        this.cache.clear(key)
    }

}

let link=new CACHE(3000)

link.setCache(124)
link.getCache(124)


setTimeout(()=>{
link.getCache(124)
link.cacheClear(124)
},4000)