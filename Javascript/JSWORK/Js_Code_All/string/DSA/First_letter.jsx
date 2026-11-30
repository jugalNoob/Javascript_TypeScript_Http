let str='jugal'
let result=''
for(let i=0;i<str.length; i++){

    let camel=str[i]


    if(i === 0){
    result+=str[i].toUpperCase()
    }else{
                result+=str[i].toLowerCase()
    }
}

console.log(result)


let str = "jugal";

let result = str[0].toUpperCase() + str.slice(1).toLowerCase();

console.log(result);