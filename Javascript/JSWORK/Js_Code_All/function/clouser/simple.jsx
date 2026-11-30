function outer() {

  let x = 0;

  return function () {
    x++;
    console.log(x);
  };
}

let io = outer();

io(); // 1
io(); // 2
io(); // 3