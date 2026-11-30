let map=new Map()

let key=12345

let obj={name:'jugal' , email:'jugal@gmailcom'}

map.set(key, {obj})




if(map.has(key)){

    console.log(map.get(key))
}


console.log(map.size)

console.log(map.keys())
console.log(map.values())