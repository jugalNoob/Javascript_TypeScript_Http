Q31 — Race rejection
try {

    const result = await Promise.race([

        Promise.reject("ERROR"),

        new Promise(resolve =>
            setTimeout(() => resolve("SUCCESS"), 1000)
        )

    ]);

    console.log(result);

} catch (error) {

    console.log(error);

}

What happens?

🔥 Level 12 — Promise.any
Q32
const result = await Promise.any([

    Promise.reject("A"),

    Promise.resolve("B"),

    Promise.resolve("C")

]);

console.log(result);

Output?

Q33 — All rejected
try {

    await Promise.any([
        Promise.reject("A"),
        Promise.reject("B"),
        Promise.reject("C")
    ]);

} catch (error) {

    console.log(error instanceof AggregateError);
    console.log(error.errors);
}

What are the two outputs?

💀 Level 13 — Microtask chain
Q34
console.log("1");

Promise.resolve()
    .then(() => {
        console.log("2");

        return Promise.resolve();
    })
    .then(() => {
        console.log("3");
    });

Promise.resolve().then(() => {
    console.log("4");
});

console.log("5");

This one is about the Promise reaction queue.

Predict the exact order.

☠️ Level 14 — async + Promise + microtasks
Q35
async function test() {

    console.log("A");

    await Promise.resolve();

    console.log("B");

    Promise.resolve().then(() => {
        console.log("C");
    });

    console.log("D");
}

console.log("E");

test();

Promise.resolve().then(() => {
    console.log("F");
});

console.log("G");

🔥 Predict every line.

☠️☠️ Level 15 — nextTick + Promise + async
Q36 — Node.js specific
console.log("A");

process.nextTick(() => {
    console.log("B");
});

Promise.resolve().then(() => {
    console.log("C");
});

async function test() {

    console.log("D");

    await Promise.resolve();

    console.log("E");
}

test();

console.log("F");

Exact order?

💀💀 Level 16 — Promise constructor trap
Q37
const promise = new Promise((resolve) => {

    console.log("A");

    resolve("B");

    console.log("C");

});

promise.then(value => {
    console.log(value);
});

console.log("D");

Does resolve() immediately stop the Promise constructor?

Q38 — Very tricky
const promise = new Promise((resolve, reject) => {

    resolve("A");
    resolve("B");
    reject("C");

});

promise.then(
    value => console.log(value),
    error => console.log(error)
);

What is printed?

☠️ Level 17 — Promise executor is synchronous
Q39
console.log("1");

const p = new Promise(resolve => {

    console.log("2");

    resolve();

});

p.then(() => {
    console.log("3");
});

console.log("4");

Exact order?

💀 Level 18 — Async concurrency
Q40
function delay(name, time) {

    return new Promise(resolve => {

        setTimeout(() => {
            console.log(name);
            resolve(name);
        }, time);

    });

}

async function test() {

    const a = delay("A", 3000);
    const b = delay("B", 1000);
    const c = delay("C", 2000);

    await a;
    await b;
    await c;

    console.log("DONE");
}

test();

Important question:

Does B wait for A to finish before its timer starts?

☠️☠️ Level 19 — Advanced error propagation
Q41
async function test() {

    return Promise.resolve()
        .then(() => {
            throw new Error("A");
        })
        .catch(() => {
            throw new Error("B");
        });

}

test()
    .then(() => {
        console.log("SUCCESS");
    })
    .catch(error => {
        console.log(error.message);
    });

Output?

☠️☠️ Level 20 — FINAL BOSS

Don't run this until you've solved the previous ones.

console.log("1");

process.nextTick(() => {
    console.log("2");
});

Promise.resolve().then(() => {
    console.log("3");

    return Promise.resolve();
}).then(() => {
    console.log("4");
});

async function test() {

    console.log("5");

    await Promise.resolve();

    console.log("6");

    await Promise.resolve();

    console.log("7");
}

test();

setTimeout(() => {
    console.log("8");
}, 0);

Promise.resolve().then(() => {
    console.log("9");
});

console.log("10");
Your job

Predict:

1
?
?
?
?
?
?
?
?
?

Then explain why each line enters the queue when it does.