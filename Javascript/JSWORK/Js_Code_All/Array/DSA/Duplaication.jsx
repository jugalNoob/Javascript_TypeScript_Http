function Duplicar(data) {
    let i = 0;

    for (let j = 1; j < data.length; j++) {
        if (data[i] !== data[j]) {
            i++;
            data[i] = data[j];
        }
    }

    return {
        count: i + 1,
        array: data.slice(0, i + 1)
    };
}

let data = [0, 1, 1, 2, 2, 3, 3, 4, 5];

console.log(Duplicar(data));