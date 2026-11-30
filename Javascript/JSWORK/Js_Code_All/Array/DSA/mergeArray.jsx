let data=[10 , 20 , 30 , 40 , 50]

let data1=[60 , 70 , 80]

let data3=data.concat(data1)
console.log(data3)


let data3=[...data , ...data1]
console.log(data3)




let data=[10 , 20 , 30 , 40 , 50]

let data1=[60 , 70 , 80]

let data3=[]
console.log(data3)

for(let i=0; i<data.length; i++){

    data3[i]=data[i]
}


for(let i=0; i<data1.length; i++){

    data3[data.length+i]=data1[i]
}

console.log(data3)