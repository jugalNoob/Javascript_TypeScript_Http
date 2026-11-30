let data=[{name:'jugal'} , {name:'karan'}]

console.log(data)

for(let a in data){

    console.log(data[a])
}


2 .  ::::::::::::::::::

let data=[{name:'jugal'} , {name:'karan'}]

console.log(data)

for(let a in data){

    console.log(data[a])
    
    console.log(data[a].name)
}


3 . :::::::::: 


for (let a in data) {
    console.log("Index:", a)
    console.log("Name:", data[a].name)
}

Output:

Index: 0
Name: jugal

Index: 1
Name: karan