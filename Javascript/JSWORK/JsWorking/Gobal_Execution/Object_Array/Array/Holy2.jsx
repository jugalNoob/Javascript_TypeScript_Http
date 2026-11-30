1️⃣ What is a HOLEY array?

A HOLEY array is an array that has missing indexes.

❌ Not “value is undefined”
✅ “index does not exist”

2️⃣ Two very different cases (CRITICAL)
❌ Case A — Explicit undefined (NO HOLE)
const a = [1, undefined, 3];


✔ Index 1 exists
✔ Value is undefined
✔ NOT hole

a.hasOwnProperty(1) === true

✅ Case B — Missing index (HOLE)
const b = [1, , 3];


✔ Index 1 does NOT exist
✔ This creates a HOLE

b.hasOwnProperty(1) === false


🔥 This single comma causes de-optimization.

3️⃣ How HOLES downgrade V8 arrays
Start (fast)
const arr = [1, 2, 3];

elements_kind: PACKED_SMI_ELEMENTS
[ 1 ][ 2 ][ 3 ]

Add hole using undefined incorrectly
arr[5] = 100;


🚨 Creates holes at index 3 and 4

elements_kind: HOLEY_SMI_ELEMENTS

4️⃣ ASCII — PACKED vs HOLEY
🔹 PACKED (Fast)
Index:   0    1    2
        ┌──┬──┬──┐
Values: │ 1│ 2│ 3│
        └──┴──┴──┘


✔ Contiguous
✔ Predictable
✔ CPU cache friendly

🔹 HOLEY (Slow)
Index:   0    1    2    3    4    5
        ┌──┬──┬──┬──┬──┬──┐
Values: │ 1│ 2│ 3│ ❌│ ❌│100│
        └──┴──┴──┴──┴──┴──┘
               ↑    ↑
              HOLES


❌ Engine must check:
“Does index exist?”

5️⃣ Why HOLES are expensive

Every read becomes:

if (element exists?) {
   load value
} else {
   return undefined
}


🔥 Extra CPU branch
🔥 Kills JIT optimizations
🔥 Slower loops
🔥 Worse cache locality

6️⃣ All HOLEY element kinds
Fast → Slow
PACKED_SMI_ELEMENTS
PACKED_DOUBLE_ELEMENTS
PACKED_ELEMENTS
HOLEY_SMI_ELEMENTS
HOLEY_DOUBLE_ELEMENTS
HOLEY_ELEMENTS

⚠ Once HOLEY → never goes back

7️⃣ Ways you accidentally create HOLES
❌ Sparse assignment
arr[10] = 1;

❌ Array literal hole
[1, , 2]

❌ delete
delete arr[2];

❌ Reducing length
arr.length = 100;

8️⃣ Correct way (KEEP PACKED)
✅ Use explicit undefined
arr.push(undefined); // no hole

✅ Fill gaps
arr.fill(0, 3, 5);

✅ Build arrays sequentially
const arr = [];
for (let i = 0; i < 100; i++) {
  arr.push(i);
}

9️⃣ Interview One-Liner (🔥 memorize)

In V8, holes occur when array indexes are missing, not when values are undefined. Holes force the engine to downgrade arrays to HOLEY element kinds, introducing existence checks and reducing JIT optimizations.

🔥 BONUS: Why forEach skips holes
[1, , 3].forEach(v => console.log(v));


Output:

1
3


✔ Holes are skipped
✔ undefined is NOT skipped