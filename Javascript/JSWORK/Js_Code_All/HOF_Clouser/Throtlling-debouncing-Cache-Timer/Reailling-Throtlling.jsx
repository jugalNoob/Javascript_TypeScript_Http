Excellent 🔥
This is a very common frontend + interview question.

You already understand throttle. Now let’s go deeper.

🧠 First: What is Throttle?

Throttle =
👉 Limit function execution to once every X milliseconds.

Now inside throttle there are two behaviors:

Leading

Trailing

🥇 1️⃣ Leading Throttle

👉 Executes immediately on the first call.
👉 Then ignores calls during delay.

Timeline Example (delay = 3s)

User clicks at:

0s  1s  2s  3s  4s  5s


Leading throttle output:

0s      3s      6s


✔ Runs immediately
✔ Then waits

🥈 2️⃣ Trailing Throttle

👉 Executes after delay ends
👉 Runs with the last event data

Same timeline:
0s  1s  2s  3s  4s  5s


Trailing throttle output:

3s      6s


❌ Does NOT run immediately
✔ Runs after delay

🎯 Difference in Simple Words
Leading	Trailing
Runs at start	Runs at end
Immediate response	Delayed response
Good for button clicks	Good for final updates
🔥 Real-World Example
Scroll Event

Leading → Update UI instantly

Trailing → Save final scroll position

🧠 Visual Comparison

Imagine delay = 3 seconds

User clicks at:

0s 1s 2s 3s 4s 5s

Leading Only
✔ 0s
      ✔ 3s
            ✔ 6s

Trailing Only
      ✔ 3s
            ✔ 6s

Both (Leading + Trailing)
✔ 0s
      ✔ 3s
            ✔ 6s


Difference is subtle but logic differs internally.

🧩 Code Example
Leading Throttle
function throttle(fn, delay){
  let lastCall = 0;

  return function(...args){
    const now = Date.now();

    if(now - lastCall >= delay){
      lastCall = now;
      fn(...args);
    }
  }
}


Runs immediately.

Trailing Throttle
function throttle(fn, delay){
  let timer = null;

  return function(...args){
    if(!timer){
      timer = setTimeout(()=>{
        fn(...args);
        timer = null;
      }, delay);
    }
  }
}


Good 🔥 now we’ll clearly understand:

How this throttle works

Why we use it

When to use it

How it is different from debounce

✅ Your Code
function throttle(fn, delay){
  let timer = null;

  return function(...args){
    if(!timer){
      timer = setTimeout(()=>{
        fn(...args);
        timer = null;
      }, delay);
    }
  }
}

🧠 How This Throttle Works (Step-by-Step)

Assume:

delay = 3000ms


User clicks button many times quickly.

🔹 First Click

timer is null

if(!timer) → TRUE

setTimeout() starts 3-second timer

timer now holds timeout ID

Now function is waiting to execute after 3 seconds.

🔹 Second Click (within 3 seconds)

timer is NOT null

if(!timer) → FALSE

Nothing happens

Click ignored ❌

🔹 After 3 Seconds

The setTimeout callback runs:

fn(...args)
timer = null


Now timer resets.

🔹 Next Click (after 3 seconds)

timer is null again

New timer starts

🎯 What This Means

👉 Function can run only once per delay period

Even if user triggers 100 times.

That is throttling.

🔥 Why We Use Throttle

Some events fire too frequently:

scroll

resize

mousemove

keypress

window resize

Example:

Scroll event can fire 100+ times per second.

Without throttle:

Too many function calls

Performance slow

CPU high usage

With throttle:

Runs every X milliseconds only

Performance controlled

Smooth UI

🧠 Simple Real-Life Example

Imagine ATM machine:

You can withdraw money only once every 10 seconds.

If you press button again immediately → ignored.

That’s throttle