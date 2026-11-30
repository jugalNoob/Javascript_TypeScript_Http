let data = [10, 20, 30, 50];

let max = data[0];

for (let value of data) {
    if (value > max) {
        max = value;
    }
}

console.log(max);



let data = [10, 20, 30, 50, 5, 100];

let min = data[0];
let max = data[0];

for (let value of data) {

    if (value < min) {
        min = value;
    }

    if (value > max) {
        max = value;
    }
}

console.log("Minimum:", min);
console.log("Maximum:", max);