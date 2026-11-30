// Exponential jitter function


function calculateDecorrelatedJitter(
  baseDelay,
  previousDelay,
  maxDelay
) {
  const min = baseDelay;
  const max = previousDelay * 3;

  const randomDelay =
    Math.random() * (max - min) + min;

  return Math.min(randomDelay, maxDelay);
}


function jitter(base, attempt) {
    const ji = Math.floor(base * Math.pow(2, attempt));
    return Math.floor(ji * Math.random());
}

// Retry wrapper with exponential backoff + jitter
function wrap(fn, { retries = 10, baseDelay = 300 } = {}) {
    return async function (...args) {
        for (let i = 0; i < retries; i++) {
            try {
                // Await in case fn is async
                const result = await fn(...args);
                return result; // success
            } catch (error) {
                console.error(`Attempt ${i + 1} failed: ${error.message}`);

                if (i === retries - 1) throw error; // last attempt, rethrow

                // Delay with exponential backoff + jitter
                const delayTime = baseDelay + jitter(baseDelay, i);
                console.log(`Retrying in ${delayTime}ms...`);
                await new Promise(res => setTimeout(res, delayTime));
            }
        }
    };
}


// Example async function
async function unstableTask() {
    if (Math.random() < 0.7) throw new Error("Random failure");
    return "Success!";
}

// Wrap with retries
const wrappedTask = wrap(unstableTask, { retries: 5, baseDelay: 300 });

(async () => {
    try {
        const result = await wrappedTask();
        console.log("Result:", result);
    } catch (err) {
        console.log("All retries failed:", err.message);
    }
})();




// function test1(){
// if(18===18) throw new 'equal not'
// }

// let coin=wrap(test1)
// coin()
