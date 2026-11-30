Perfect comparison question 👍
This comes a lot in interviews. Let’s keep it simple, real-life + code.

🧠 Core difference (plain English)

| Concept         | Meaning                                     |
| --------------- | ------------------------------------------- |
| **Wrapper**     | Adds **extra behavior around ONE function** |
| **Composition** | Chains **MULTIPLE functions together**      |


🍔 Real-life analogy
Wrapper

🍕 Food delivery bag

Same food

Extra packaging

No change to food itself

Composition

🍞 → 🍳 → 🧀 → 🍔

Multiple steps

Output of one step → input of next



✅ Wrapper function (code)
function withLogging(fn) {
    return function (...args) {
        console.log("Before");
        const result = fn(...args);
        console.log("After");
        return result;
    };
}

function add(a, b) {
    return a + b;
}

const loggedAdd = withLogging(add);
loggedAdd(2, 3);

What happens?
Before → add → After



✅ Function composition (code)
const add2 = x => x + 2;
const multiply3 = x => x * 3;

const pipe = (...fns) => value =>
    fns.reduce((v, fn) => fn(v), value);

const result = pipe(add2, multiply3)(5);
console.log(result);

What happens?
5 → add2 → multiply3 → result

🧠 Key differences (interview-ready)



| Feature             | Wrapper         | Composition           |
| ------------------- | --------------- | --------------------- |
| Purpose             | Add behavior    | Build pipeline        |
| Functions           | 1 main function | Many functions        |
| Changes output flow | ❌ No            | ✅ Yes                 |
| Common use          | Logging, auth   | Validation, transform |
| Pattern             | Decorator       | Functional pipeline   |




🎯 Interview one-liner

“Wrapper adds behavior around a function, while composition connects multiple functions into a processing pipeline.”

🚀 Real Node.js usage

#

| Scenario            | Use         |
| ------------------- | ----------- |
| API logging         | Wrapper     |
| Auth middleware     | Wrapper     |
| Request validation  | Composition |
| Data transformation | Composition |



⚠️ Beginner confusion

❌ Thinking wrappers and composition are the same
✔ Wrappers surround, composition chains

