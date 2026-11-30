1. [string, number] → Tuple
let ui:[string,number]=['jugal' , 45]
console.log(ui)

This means:

index 0 → must be string
index 1 → must be number

So:

['jugal', 45]  // ✅



2. string[] → Array
This means:

Every element must be a string.
let st: string[]=['juga' ]
console.log(st)

3. [string] → Tuple with exactly one string
let str: [string]=['string' ]
console.log(str)