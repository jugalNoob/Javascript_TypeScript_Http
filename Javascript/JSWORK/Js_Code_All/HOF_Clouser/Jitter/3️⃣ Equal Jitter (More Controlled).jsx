
function tes1(delay, count, maxDelay = 10000) {
    let value = Math.min(delay * Math.pow(2, count), maxDelay);

    let jitter = value / 2 + Math.random() * (value / 2);

    console.log(Math.floor(jitter));
}




function loop() {
    for (let i = 1; i < 30; i++) {
        tes1(10, i);
    }
}


loop();//#endregion



🔥 3️⃣ Equal Jitter (More Controlled)

Instead of fully random:

function calculateEqualJitter(baseDelay, attempt) {
  const exponentialDelay = baseDelay * Math.pow(2, attempt);
 
  return exponentialDelay / 2 + Math.random() * (exponentialDelay / 2);
}

 

This guarantees:

At least half delay
+ random half


More stable in high-load systems.





function tes1(delay, count, maxDelay = 10000) {
    let value = Math.min(delay * Math.pow(2, count), maxDelay);

    let jitter = value / 2 + Math.random() * (value / 2);

    console.log(Math.floor(jitter));
}




function loop() {
    for (let i = 1; i < 30; i++) {
        tes1(10, i);
    }
}


loop();