🔥 Level 13 — Prototype trap
Q31
let user = {
    name: "Jugal",
    age:45
};

console.log('age' in user)

console.log("toString" in user);

user
 ↓
Object.prototype
 ↓
toString
Why?

in checks:

Does this property exist on the
 object OR anywhere in its prototype chain?

Your object has a prototype:

user
  ↓
Object.prototype
  ↓
toString()

toString comes from Object.prototype.



2.
console.log(Object.hasOwn(user, "toString"));

2. Object.hasOwn(user, "toString")
console.log(Object.hasOwn(user, "toString"));

Output:

false

Why?

Object.hasOwn() checks:

Does this property belong directly to user itself?

Your user contains only:

{
    name: "Jugal"
}

There is no directly-owned toString.


Why is the first one true but the second false?

💀 Level 14 — Object + array
Q32
let users = [
    { name: "A", age: 20 },
    { name: "B", age: 30 },
    { name: "C", age: 20 }
];

let result = users
    .filter(user => user.age === 20)
    .map(user => user.name);

console.log(result);

Output?

Q33 — Hard
let users = [
    { name: "A", age: 20 },
    { name: "B", age: 30 },
    { name: "C", age: 20 }
];

let result = users.reduce((sum, user) => {
    sum[user.name] = user.age;
    return sum;
}, {});

console.log(result);

What object is produced?

💀💀 Level 15 — Grouping with reduce()
Q34
let users = [
    { name: "A", city: "Jammu" },
    { name: "B", city: "Delhi" },
    { name: "C", city: "Jammu" }
];

let result = users.reduce((sum, user) => {

    if (!sum[user.city]) {
        sum[user.city] = [];
    }

    sum[user.city].push(user.name);

    return sum;

}, {});

console.log(result);

Trace the accumulator after each iteration.

💀💀💀 Final Boss — Object + Array + Reduce
Q35
let users = [
    { name: "Jugal", age: 26, city: "Jammu" },
    { name: "Rahul", age: 20, city: "Delhi" },
    { name: "Aman", age: 26, city: "Jammu" },
    { name: "Raj", age: 30, city: "Delhi" }
];

let result = users
    .filter(user => user.age >= 25)
    .reduce((sum, user) => {

        if (!sum[user.city]) {
            sum[user.city] = [];
        }

        sum[user.city].push(user.name);

        return sum;

    }, {});

console.log(result);

Trace:

users
  ↓
filter
  ↓
reduce
  ↓
object
☠️ Extreme Final Boss

Don't run this one.

let users = [
    { name: "Jugal", age: 26, skills: ["JS", "Node"] },
    { name: "Rahul", age: 20, skills: ["Python", "SQL"] },
    { name: "Aman", age: 26, skills: ["JS", "Redis"] },
    { name: "Raj", age: 30, skills: ["Node", "Kafka"] }
];

let result = users
    .filter(user => user.age >= 25)
    .flatMap(user => user.skills)
    .reduce((sum, skill) => {

        sum[skill] = (sum[skill] || 0) + 1;

        return sum;

    }, {});

console.log(result);

You need to understand:

                    users
                      ↓
                   filter
                      ↓
             only age >= 25
                      ↓
                  flatMap
                      ↓
              all skills
                      ↓
                  reduce
                      ↓
            count each skill
                      ↓
                  object

This final question combines objects + arrays + filter() + flatMap() + reduce() + object property access + ||—a very good test of whether the individual concepts are actually clear.