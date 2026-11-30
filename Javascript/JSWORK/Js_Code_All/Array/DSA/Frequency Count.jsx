let data = [10, 20, 30, 40, 50, 60];

let obj = {};

for (let i = 0; i < data.length; i++) {

    obj[data[i]] = (obj[data[i]] || 0) + 1;

}

console.log(obj);



:::::::::::::::::::::::::::::::::::::::::::::::::::::::

let data=[10 , 20 ,30 , 40 , 50 , 10]

let array=[]

let obj={}

for(let i=0; i<data.length; i++){

    let str=data[i]


    if(obj[str]){

        obj[str]++
    }else{
        obj[str]=1
    }
}

console.log(obj)

:::::::::::::::::: Duplicate :::::::::::::::::::::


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