let data=[10 , 20 , 30 , 40 , 50]
let sum = 0;

for (let i = 0; i < data.length; i++) {
    let e = data[i];

    sum = sum + e;
}

console.log(sum)




Initial sum = 0

e = 10
sum = 0 + 10
sum = 10

e = 20
sum = 10 + 20
sum = 30

e = 10
sum = 30 + 10
sum = 40



::: Second Explain  ::::::::::::::::

let result = [];

for (let i = 0; i < data.length; i++) {
    let e = data[i];

    if (e >= 20) {
        result.push(e);
    }
}

return result;


10 → false → don't add

20 → true  → add

15 → false → don't add

30 → true  → add