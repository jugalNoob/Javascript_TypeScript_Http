let data = [9, 2, 1];

for (let i = 1; i < data.length; i++) {

    let curr = data[i];
    let j = i - 1;

    while (j >= 0 && curr < data[j]) {

        data[j + 1] = data[j];
        
        j--;
    }

    data[j + 1] = curr;
}

console.log(data);