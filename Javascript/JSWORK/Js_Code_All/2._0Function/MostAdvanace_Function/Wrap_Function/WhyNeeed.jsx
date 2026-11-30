Why not just use one function?

You could:

function multiply(x, y) {
  return x * y;
}

console.log(multiply(2, 5)); // 10

This is simpler if you only need the calculation once.

Why use two functions then?

Because you can create specialized functions.

const double = multiply(2);
const triple = multiply(3);
const quadruple = multiply(4);

console.log(double(5));    // 10
console.log(triple(5));    // 15
console.log(quadruple(5)); // 20

Instead of repeatedly writing:

multiply(2, 5);
multiply(2, 10);
multiply(2, 20);

you create a reusable function:

const double = multiply(2);

and use it many times.

Real-life analogy

Imagine a machine:

multiply(2)

builds a "double machine".

multiply(3)

builds a "triple machine".

Then later you put numbers into those machines:

double(5)  -> 10
double(8)  -> 16

triple(5)  -> 15
triple(8)  -> 24

The first function configures the machine (x), and the second function uses the machine (y).

Interview keyword: Closure

This works because the inner function remembers x even after multiply has finished.

const double = multiply(2);

The returned function still remembers:

x = 2

This "remembering" behavior is called a closure.