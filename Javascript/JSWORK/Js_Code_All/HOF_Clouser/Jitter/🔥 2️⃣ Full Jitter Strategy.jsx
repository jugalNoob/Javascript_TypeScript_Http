console.log(500*Math.pow(2 , 0))

for(let i=0; i<5; i++){
console.log(500*Math.pow(2 , i))

}


🔥 2️⃣ Full Jitter Strategy (Production Style)

This is the most recommended one.

function calculateFullJitter(baseDelay, attempt) {
  const exponentialDelay = baseDelay * Math.pow(2, attempt);

  const jitter = Math.random() * exponentialDelay;

  return jitter;
}

Example:
for (let i = 0; i < 4; i++) {
  const delay = calculateFullJitter(500, i);
  console.log(`Attempt ${i + 1} delay: ${Math.round(delay)} ms`);
}


Possible output:

Attempt 1 delay: 231 ms
Attempt 2 delay: 842 ms
Attempt 3 delay: 1543 ms
Attempt 4 delay: 3021 ms


Each retry has: