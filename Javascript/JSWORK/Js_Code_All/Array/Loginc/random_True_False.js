
const io = Math.random() < 0.5;

console.log(io);



for (let i = 0; i < 5; i++) {
    console.log(Math.random() < 0.5);
}


:::::::::::::::::::::::::::::::::::::::::::::::


Remember:
- Math.random() — generates a random decimal.
- Math.floor() — rounds down to an integer.
- data.length — returns the number of elements.
- data[io] — accesses the element at the selected index.




let data = [10, 20, 30, 40];

let io = Math.floor(Math.random() * data.length);

for (let i = 0; i < io; i++) {
    console.log(data[i]);
}



