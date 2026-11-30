
let data=['jugal'  , 'str']

console.log(data[0].length)
console.log(data[1].length)


for(let i in data){

    if(data[i].length>=5){
        console.log(data[i])
    }
}

let data = ['jugal', 'str', 'javascript'];

for (let value of data) {
    console.log(value, value.length);
}
