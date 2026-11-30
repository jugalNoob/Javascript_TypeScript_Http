

Interview Memory Trick
for...in
   ↓
   IN = Index / Key

for...of
   ↓
   OF = Value

Examples:

let arr = [10, 20, 30];

for (let x in arr)
    console.log(x);

➡️ 0 1 2

for (let x of arr)
    console.log(x);

➡️ 10 20 30

Rule
Object → for...in ✅
Array  → for...of ✅

for...in  = keys/indexes
for...of  = values

Although for...in can work on arrays, in modern JavaScript you usually use for...of for arrays because you typically want the values, not the indexes.