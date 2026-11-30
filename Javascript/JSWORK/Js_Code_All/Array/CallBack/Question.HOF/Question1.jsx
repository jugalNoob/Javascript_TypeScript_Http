Q why Call HOF Function  ?

Q what is ForEach ?
What is forEach()?

forEach() loops through each element of an
 array and executes a function for every element.

It does not return a new array.
It returns undefined.
It is mainly used for side effects like lo


Q what is Reducer ?

Ans is work for array calu number

Q what is different Bettwen Filter vs Array?

Interview one-liner:
::::-----:::::
map() changes every element and returns
 transformed values.


filter() does not change elements; 
it decides which original elements stay
 in the new array.

:::--[--::::]
// Transform
[1,2,3].map(x => x + 10)
// [11,12,13]

// Filter
[1,2,3].filter(x => x > 1)
// [2,3]

:::: ---::::
map()
↓
Old Value → New Value

filter()
↓
Old Value → Keep ? Remove ?





filter()

filter() checks whether the callback result is truthy or falsy.

If true (or truthy) → keep the original element.
If false (or falsy) → remove the original element.
[1, 2, 3, 4].filter(x => x > 2)

Check:

1 > 2 → false → remove 1
2 > 2 → false → remove 2
3 > 2 → true  → keep 3
4 > 2 → true  → keep 4

Result:

[3, 4]

Notice it returns the original values (3, 4), not the result of x > 2.

Your Example
[1, 2, 3, 4].filter(x => x * 2)

Check:

1 * 2 = 2 → truthy → keep 1
2 * 2 = 4 → truthy → keep 2
3 * 2 = 6 → truthy → keep 3
4 * 2 = 8 → truthy → keep 4

Result:

[1, 2, 3, 4]

Because all callback results are truthy.