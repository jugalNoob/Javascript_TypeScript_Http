This is a very common real-world use of reduce().

Your code:

const events = [
  { type: "click" },
  { type: "view" },
  { type: "click" }
];

const metrics = events.reduce((acc, event) => {
  acc[event.type] = (acc[event.type] || 0) + 1;
  return acc;
}, {});
Goal

Count how many times each event type appears.

Expected output:

{
  click: 2,
  view: 1
}
Step 1

Initial value:

acc = {}

First event:

{ type: "click" }

Run:

acc["click"] = (acc["click"] || 0) + 1

Since:

acc["click"]

doesn't exist:

undefined || 0

becomes:

0

So:

0 + 1 = 1

Now:

acc = {
  click: 1
}

Return:

acc
Step 2

Next event:

{ type: "view" }

Current:

acc = {
  click: 1
}

Run:

acc["view"] = (acc["view"] || 0) + 1

Again:

undefined || 0

becomes:

0

So:

0 + 1 = 1

Now:

acc = {
  click: 1,
  view: 1
}
Step 3

Next event:

{ type: "click" }

Current:

acc = {
  click: 1,
  view: 1
}

Run:

acc["click"] = (acc["click"] || 0) + 1

Now:

acc["click"] = 1

So:

1 + 1 = 2

Now:

acc = {
  click: 2,
  view: 1
}
Final Result
console.log(metrics);

Output:

{
  click: 2,
  view: 1
}
Visual Flow
{}
  │
  ▼
click
  │
  ▼
{ click: 1 }

  │
  ▼
view
  │
  ▼
{ click: 1, view: 1 }

  │
  ▼
click
  │
  ▼
{ click: 2, view: 1 }



:::::::::::::::::::::::::::::::::::::::::



sum = []

[].concat([1,2])
↓
[1,2]

[1,2].concat([3,4])
↓
[1,2,3,4]





Yes 👍. This is a classic array flattening example using reduce().

Your code:

const data = [
  { items: [1, 2] },
  { items: [3, 4] }
]
.reduce((sum, e) => sum.concat(e.items), []);

console.log(data);

Output:

[1, 2, 3, 4]
Step 1

Initial value:

sum = []

First element:

e = { items: [1, 2] }

Run:

sum.concat(e.items)

becomes:

[].concat([1,2])

Result:

[1,2]

Return:

sum = [1,2]
Step 2

Next element:

e = { items: [3,4] }

Current:

sum = [1,2]

Run:

[1,2].concat([3,4])

Result:

[1,2,3,4]

Return:

sum = [1,2,3,4]
Finished

Final result:

[1,2,3,4]
Visual
sum = []

[].concat([1,2])
↓
[1,2]

[1,2].concat([3,4])
↓
[1,2,3,4]