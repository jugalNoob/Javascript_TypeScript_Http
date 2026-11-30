let data = [10, 20, 30, 40, 40];

let freq = data.reduce((sum, e) => {
    sum[e] = (sum[e] || 0) + 1;
    return sum;
}, {});

let unique = Object.values(freq).every(e => e === 1);

console.log(unique);



If you want to check all frequencies >= 1

Use Object.values():

let data = [10, 20, 30, 40, 40];

let freq = data.reduce((sum, e) => {
    sum[e] = (sum[e] || 0) + 1;
    return sum;
}, {});

let ui = Object.values(freq).every(e => e >= 1);

console.log(freq);
console.log(ui);

Output:






let data = {
    one: true,
    two: false
};

const da = Object.fromEntries(
    Object.entries(data).filter(([key, value]) => value)
);

console.log(da);
console.log(Object.entries(data))





let data = {
    one: true,
    two: false
};

let da=Object.entries(data).filter(([key,value])=>{


    return value
})


// const da = Object.keys(data).reduce((sum, key) => {
//     if (data[key] === true) {
//         sum[key] = true;
//     }

//     return sum;
// }, {});

// console.log(da);


