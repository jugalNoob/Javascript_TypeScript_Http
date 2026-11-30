reduceRight() works exactly like reduce(), but it starts from the right side (last element) of the array.

Your code:

let data = [10, 20, 30, 40]
  .reduceRight((sum, e) => sum + e, 0);

console.log(data);
Step-by-step

Array:

[10, 20, 30, 40]

Initial value:

sum = 0
Step 1 (starts from right)
sum = 0
e = 40

0 + 40 = 40
Step 2
sum = 40
e = 30

40 + 30 = 70
Step 3
sum = 70
e = 20

70 + 20 = 90
Step 4
sum = 90
e = 10

90 + 10 = 100

Result:

100
Visual
reduce()
[10,20,30,40]

0 + 10
     + 20
     + 30
     + 40

= 100
reduceRight()
[10,20,30,40]

0 + 40
     + 30
     + 20
     + 10

= 100



Why same result here?

Because addition is commutative:

10 + 20 + 30 + 40

is the same as:

40 + 30 + 20 + 10