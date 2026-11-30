🔹 PART 1: let i = 0
let i = 0;


i is created in global scope

Value = 0

🔹 PART 2: while (i < 5) loop
while (i < 5) {
    i++;
    console.log(i);
}

🔁 Loop execution step by step
Iteration 1
i = 0
i < 5 → true
i++ → 1
console.log(1)

Iteration 2
i = 1
i < 5 → true
i++ → 2
console.log(2)

Iteration 3
i = 2
→ print 3

Iteration 4
i = 3
→ print 4

Iteration 5
i = 4
→ print 5

Stop
i = 5
i < 5 → false
loop ends

✅ Output so far
1
2
3
4
5

🔹 PART 3: This line EXECUTES (not commented!)
console.log(i)


Because:

Only the for(...) line is commented

This console.log(i) is active code

At this moment:

i = 5

Output
5

🔹 PART 4: Final line
console.log(0)


Just prints literal 0

Has nothing to do with i

Output
0

✅ FINAL OUTPUT (ORDER MATTERS)
1
2
3
4
5
5
0

🔹 ASCII EXECUTION FLOW
GLOBAL SCOPE
│
├─ let i = 0
│
├─ while loop
│   ├─ print 1
│   ├─ print 2
│   ├─ print 3
│   ├─ print 4
│   └─ print 5
│
├─ console.log(i) → 5
│
└─ console.log(0) → 0

🔑 INTERVIEW TAKEAWAYS

while loop checks condition before every iteration

i++ before console.log(i) changes output (starts from 1)

Comments apply line by line

let i declared outside → accessible everywhere below


