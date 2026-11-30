The Promise executor runs synchronously; the .then() or .catch() callback runs as a microtask.

const test = () => {}       → function created/assigned during execution

test()                      → synchronous function call

new Promise(...)            → synchronous Promise creation

Promise executor            → synchronous

res(...) / rej(...)         → changes Promise state

.then(...) / .catch(...)    → callback goes to Microtask Queue