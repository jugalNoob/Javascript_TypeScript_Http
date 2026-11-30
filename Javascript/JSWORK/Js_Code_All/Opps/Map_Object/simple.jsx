let data=new Map()

let key=1233

let object={name:'jugal' , gender:'female'}
data.set(key , {object})

console.log(data.has(key))

let value=data.get(key)

console.log(value.object.name)

console.log(data.entries([value]))

console.log(data.keys().next().value)

