let obj = {
    a:1,
    b:2
}

for(let key in obj){

    delete obj[key]
}

console.log(obj)