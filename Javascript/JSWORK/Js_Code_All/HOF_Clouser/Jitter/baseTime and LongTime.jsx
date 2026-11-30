

function jitter(base, i, maxValue) {
    // exponential growth
    let jit = Math.min(base + Math.pow(2, i), maxValue);
    let result = Math.floor(Math.random() * jit);
    return result;
}

function Looping() {
    const results = [];
    for (let i = 0; i < 10; i++) {
        results.push(jitter(5000, i, 10000));
    }
    return results;
}

console.log(Looping());

