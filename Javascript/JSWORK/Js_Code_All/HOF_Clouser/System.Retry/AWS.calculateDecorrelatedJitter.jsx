calculateDecorrelatedJitter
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


function retryWithDecorrelatedJitter(
  fn,
  retries = 5,
  baseDelay = 500,
  maxDelay = 10000
) {
  return async function (...args) {
    let delay = baseDelay;

    for (let attempt = 0; attempt < retries; attempt++) {
      try {
        console.log(`Attempt ${attempt + 1}`);
        return await fn(...args);
      } catch (error) {
        if (attempt === retries - 1) {
          throw error;
        }

        delay = calculateDecorrelatedJitter(
          baseDelay,
          delay,
          maxDelay
        );

        console.log(`Retrying in ${Math.round(delay)} ms`);

        await new Promise((res) =>
          setTimeout(res, delay)
        );
      }
    }
  };
}


function test1(){
if(18===18) throw new 'equal not'
}

let coin=retryWithDecorrelatedJitter(test1)
coin()

