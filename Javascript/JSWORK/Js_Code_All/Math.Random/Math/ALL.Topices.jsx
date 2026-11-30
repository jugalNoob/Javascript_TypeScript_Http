f you mean JavaScript Math topics (all topics related to Math in JS), here is a complete list of commonly used Math methods and concepts.

JavaScript provides the built-in Math object for mathematical calculations.

1️⃣ Basic Math Properties

These give constant values.

Math.PI
Math.E
Math.LN2
Math.LN10
Math.SQRT2
Math.SQRT1_2


Example

console.log(Math.PI)

2️⃣ Rounding Methods
Math.round()

Rounds to the nearest integer.

Math.round(4.6) // 5
Math.round(4.3) // 4

Math.floor()

Rounds down.

Math.floor(4.9) // 4

Math.ceil()

Rounds up.

Math.ceil(4.1) // 5

Math.trunc()

Removes decimal part.

Math.trunc(4.9) // 4

3️⃣ Random Numbers
Math.random()

Generates number between 0 and 1.

Math.random()


Random number example:

let num = Math.floor(Math.random()*10)

4️⃣ Power and Roots
Math.pow()
Math.pow(2,3) // 8

Math.sqrt()
Math.sqrt(16) // 4

Math.cbrt()
Math.cbrt(27) // 3

5️⃣ Min and Max
Math.min()
Math.min(2,5,1,7) // 1

Math.max()
Math.max(2,5,1,7) // 7


Example with array:

let arr = [3,5,7,1]

Math.max(...arr)

6️⃣ Absolute Value
Math.abs()
Math.abs(-10) // 10

7️⃣ Logarithmic Functions
Math.log()
Math.log(10)

Math.log10()
Math.log10(100) // 2

8️⃣ Trigonometric Functions

Used in geometry and graphics.

Math.sin()
Math.cos()
Math.tan()
Math.asin()
Math.acos()
Math.atan()


Example:

Math.sin(Math.PI/2)

9️⃣ Sign and Clamping
Math.sign()
Math.sign(-5) // -1
Math.sign(5)  // 1

Math.clz32()

Counts leading zeros.

🔟 Useful Practical Math Examples
Random number between 1 and 10
Math.floor(Math.random()*10)+1

Random dice roll
Math.floor(Math.random()*6)+1

Largest number in array
let arr=[10,20,5,30]

Math.max(...arr)

1️⃣1️⃣ Most Used Math Functions in Real Projects

These are used 90% of the time:

Math.random()
Math.floor()
Math.ceil()
Math.round()
Math.max()
Math.min()
Math.pow()
Math.sqrt()
Math.abs()

1️⃣2️⃣ Math in Interview Problems

Common uses:

Random generators

Number rounding

Distance calculation

Geometry

Game logic

Algorithms

Example:

Snake and Ladder dice roll
Tic Tac Toe AI
Random ID generation
