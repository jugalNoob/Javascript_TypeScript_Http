11. apply()
function sum(a, b, c) {
  return a + b + c;
}


console.log(
  sum.apply(null, [10, 20, 30])
);
12. bind()
const obj = {
  x: 10
};


function show(a, b) {
  console.log(this.x + a + b);
}


const fn = show.bind(obj, 5);


fn(10);
13. Bind Cannot Easily Be Overridden
function show() {
  console.log(this.name);
}


const a = { name: "A" };
const b = { name: "B" };


const fn = show.bind(a);


fn.call(b);
14. Arrow Function + arguments
function outer() {


  const arrow = () => {
    console.log(arguments[0]);
  };


  arrow("inner");
}


outer("outer");

What gets printed?

15. Default Parameter Scope
let x = 10;


function test(
  a = x,
  x = 20
) {
  console.log(a);
}


test();

Does this print 10, 20, or throw an error?

16. Recursive Function
function factorial(n) {
  if (n === 0) return 1;


  return n * factorial(n - 1);
}


console.log(factorial(5));
17. Function Returning Function
function multiply(a) {
  return function (b) {
    return a * b;
  };
}


console.log(
  multiply(5)(4)
);
18. IIFE
(function (x) {
  console.log(x * 2);
})(10);

What is an IIFE and why does this immediately execute?

19. Higher-Order Function
function calculate(a, b, operation) {
  return operation(a, b);
}


const result = calculate(
  10,
  20,
  (x, y) => x + y
);


console.log(result);
20. Very Tricky Event Loop + Closure
function test() {
  console.log("A");


  setTimeout(() => {
    console.log("B");
  }, 0);


  Promise.resolve().then(() => {
    console.log("C");
  });


  console.log("D");
}


test();