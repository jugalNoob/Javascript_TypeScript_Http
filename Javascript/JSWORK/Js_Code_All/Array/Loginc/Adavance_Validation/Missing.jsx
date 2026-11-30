let data=[0,1 , 2 , 4 , 5]

function missing(){

    let sum=0

for(let i=0; i<data.length; i++){

    sum+=data[i]

}
return data.length*(data.length+1)/2-sum

}

console.log(missing(data))




Dry Run

Array:

[1,2,4,5]

Actual sum:

1 + 2 + 4 + 5 = 12

Expected numbers:

1 2 3 4 5

Expected sum:

5 × 6 / 2 = 15

Missing:

15 - 12 = 3