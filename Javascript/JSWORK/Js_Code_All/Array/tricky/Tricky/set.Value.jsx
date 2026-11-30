Yes. Let's separate Set, forEach, 
and map, because they solve 
different problems.

1. Set = unique values

A Set automatically removes
 duplicates:

let data = [10, 20, 10, 30, 20, 40];

let result = new Set(data);

console.log(result);
// Set(4) { 10, 20, 30, 40 }

Think:

Array → Set
[10,20,10,30,20,40]
        ↓
[10,20,30,40]

A Set is mainly used when
 you care about uniqueness.

2. Why forEach()?

forEach() is used when you
 want to perform an action
  for every element.

Example:

let data = ['write', 'read'];

let obj = {};

data.forEach((e) => {
    obj[e] = true;
});

console.log(obj);

Result:

{
    write: true,
    read: true
}

Here you're saying:

"For every element, do something."

write → obj.write = true
read  → obj.read = true
3. Why not map()?

map() is normally used when you want to create a new array.

Example:

let data = [10, 20, 30];

let result = data.map((e) => {
    return e * 2;
});

console.log(result);
// [20, 40, 60]

Think:

10 → 20
20 → 40
30 → 60

new array → [20,40,60]