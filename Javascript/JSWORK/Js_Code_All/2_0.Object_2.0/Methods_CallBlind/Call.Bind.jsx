
Partial function application (preset arguments)

const multiply = (a, b) => a * b;
const double = multiply.bind(null, 2);
console.log(double(5)); // 10

🔹 Common Interview Question:

Explain the difference between bind, call, and apply.
Give a real-world use case for each.

