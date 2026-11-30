Most Common Interview Questions
1. Difference Between filter() and map()
filter
[1,2,3,4].filter(x => x > 2)

Output:

[3,4]

Length may change.

map
[1,2,3,4].map(x => x * 2)

Output:

[2,4,6,8]

Length stays the same.

2. What Does filter() Return?

Always a new array.

const arr = [1,2,3];

const result = arr.filter(x => x > 1);

Output:

[2,3]

Original array unchanged.

3. What Happens If Condition Always Returns True?
[1,2,3].filter(() => true)

Output:

[1,2,3]

Everything kept.

4. What Happens If Condition Always Returns False?
[1,2,3].filter(() => false)

Output:

[]

Everything removed.

5. Tricky Question
const result = [1,2,3].filter(num => {
  num > 1;
});

console.log(result);

Output:

[]

Why?

Because:

{
  num > 1;
}

has no return.

Equivalent:

{
  return undefined;
}

undefined is treated as false.

Correct:

[1,2,3].filter(num => {
  return num > 1;
});

or

[1,2,3].filter(num => num > 1);
6. Using Index
const data = ['a','b','c','d'];

const result = data.filter((value, index) => index % 2 === 0);

Output:

['a','c']