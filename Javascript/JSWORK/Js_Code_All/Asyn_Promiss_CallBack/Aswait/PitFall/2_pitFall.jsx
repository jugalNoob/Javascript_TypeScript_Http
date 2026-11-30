1. Forgetting await
async function test() {
    return 100;
}

let data = test();

console.log(data);

Output:

Promise { 100 }

Not:

100

Fix:

let data = await test();


async function test(params) {
    
 return 45
}


let data=await test()
console.log(data)

test().then((data) => {
    console.log(data);
});
Promise.resolve(45);





2. Using async map() without Promise.all()
const arr = [1, 2, 3];

const result = arr.map(async x => x * 2);

console.log(result);

Output:

[Promise, Promise, Promise]


2. Using async map() without Promise.all()
const arr = [1, 2, 3];

const result = arr.map(async x => x * 2);

console.log(result);

Output:

[Promise, Promise, Promise]

Fix:

const result = await Promise.all(
    arr.map(async x => x * 2)
);
3. forEach() with async

Bad:

[1,2,3].forEach(async (x) => {
    await test(x);
});

console.log('done');

forEach() does not wait.

Better:

for (const x of [1,2,3]) {
    await test(x);
}

Or:

await Promise.all(
    [1,2,3].map(test)
);
4. Not returning a Promise in .then()

Bad:

test()
.then(() => {
    test1();
})
.then(() => {
    console.log('finished');
});

test1() is not chained.

Good:

test()
.then(() => {
    return test1();
})
.then(() => {
    console.log('finished');
});
5. Promise.all() fails completely if one fails



await Promise.all([
    Promise.resolve(1),
    Promise.reject('error'),
    Promise.resolve(3)
]);

Throws:

error

If you need all results:

await Promise.allSettled([...]);
6. Thinking Promise.race() means first success
Promise.race([
    Promise.reject('error'),
    Promise.resolve('success')
]);

Output:

error

race() = first settled (resolve or reject).

7. Thinking Promise.any() means first promise
Promise.any([
    Promise.reject('error'),
    Promise.resolve('success')
]);

Output:

success

any() ignores rejections and waits for first success.

8. Swallowing errors

Bad:

async function main() {
    try {
        await test();
    } catch (err) {
        console.log(err);
    }
}

The caller never knows an error happened.

Better:

async function main() {
    try {
        await test();
    } catch (err) {
        throw err;
    }
}
9. Sequential instead of parallel

Slow:

const a = await getUser();
const b = await getOrders();
const c = await getProducts();

Fast:

const [a, b, c] = await Promise.all([
    getUser(),
    getOrders(),
    getProducts()
]);
10. Forgetting catch()
Promise.reject('error');

May cause:

UnhandledPromiseRejection

Always handle:

Promise.reject('error')
    .catch(console.log);
11. setTimeout vs Promise
console.log(1);

setTimeout(() => console.log(2));

Promise.resolve()
    .then(() => console.log(3));

console.log(4);

Output:

1
4
3
2

Because:

Call Stack
↓
Microtasks (Promise)
↓
Macrotasks (setTimeout)
12. await on a non-Promise
let x = await 100;

Works!

JavaScript converts it to:

await Promise.resolve(100);

Output:

100
13. new Promise() executor runs immediately
const p = new Promise(() => {
    console.log('running');
});

Output:

running

even if you never call .then().

This surprises many developers.

Most common interview traps
map(async ...) → returns Promises.
forEach(async ...) doesn't wait.
Promise.all() fails fast.
Promise.race() can reject first.
Promise.any() throws AggregateError if all fail.
Event loop order (Promise.then vs setTimeout).
Async functions always return a Promise.
Parallel (Promise.all) vs sequential (await one by one).

If you master these 8 topics, you'll handle the majority of tricky async/Promise interview questions.