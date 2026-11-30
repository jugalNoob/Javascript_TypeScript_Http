🧠 What is Jitter?

Jitter = adding randomness to retry delay

Instead of:

wait 1000ms


We do:

wait random time between 0 → 1000ms


This prevents all clients from retrying at the same time.





function waitWithJitter(maxDelay) {
  const jitterDelay = Math.random() * maxDelay;

  console.log(`Waiting ${Math.round(jitterDelay)} ms`);

  return new Promise((resolve) =>
    setTimeout(resolve, jitterDelay)
  );
}



Usage:
await waitWithJitter(1000);


This waits a random time between:

0 ms → 1000 ms
