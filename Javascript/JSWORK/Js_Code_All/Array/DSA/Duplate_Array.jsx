let data = [10, 20, 30, 40, 50, 10];

let array = [];
let obj = {};

for (let i = 0; i < data.length; i++) {

    let value = data[i];

    if (obj[value] === undefined) {
        obj[value] = 1;
    } else {
        obj[value]++;

        if (obj[value] === 2) {
            array.push(value);
        }
    }
}

console.log(obj);


//  seond ===========


let data = [10, 20, 30, 10, 20, 40, 10];

let obj = {};
let duplicates = [];

for (let value of data) {
    obj[value] = (obj[value] || 0) + 1;

    if (obj[value] === 2) {
        duplicates.push(value);
    }
}

console.log(obj);
console.log(duplicates);



thired one ===================


let data=[10 , 20 ,30 , 40 , 50 , 10]

let array=[]

let obj={}

for(let i=0; i<data.length; i++){

    let str=data[i]


    if(obj[str] === undefined){

    obj[str]=1
    }else{
       if(obj[str] === 1){

        array.push(data[i])
       }
    }
}

console.log(obj)
console.log(array)


:::::::::::::::::::::::::::::::::::



let data = [10, 20, 10, 30, 20, 40];

let obj = {};
let dup = [];
let unique = [];

for (let value of data) {

    obj[value] = (obj[value] || 0) + 1;

    if (obj[value] === 1) {
        // First time seeing this value
        unique.push(value);
    } else {
        // Duplicate found
        dup.push(value);
    }
}

console.log("Frequency:", obj);
console.log("Duplicates:", dup);
console.log("Unique Array:", unique);