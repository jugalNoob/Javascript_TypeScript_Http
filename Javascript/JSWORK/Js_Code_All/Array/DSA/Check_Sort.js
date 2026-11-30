let data = [10, 20, 30];

let sorted = true;

for (let i = 0; i < data.length - 1; i++) {
    if (data[i] > data[i + 1]) {
        sorted = false;
        break;
    }
}

console.log(sorted);