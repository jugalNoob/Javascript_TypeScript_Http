function debounce(fn, delay) {
    let timer;

    return function (...args) {
        clearTimeout(timer);          // cancel previous scheduled call
        timer = setTimeout(() => {    // schedule new call
            fn(...args);              // execute after delay
        }, delay);
    }
}

// Example usage
function message(text) {
    console.log('Message:', text, 'at', new Date().toLocaleTimeString());
}

const debouncedMessage = debounce(message, 2000);

debouncedMessage("Hello 1");
debouncedMessage("Hello 2");
debouncedMessage("Hello 3");



// How it works step-by-step

// Assume delay = 2000ms (2 seconds):

// Call 1 → schedules message("Hello 1") to run in 2s

// Call 2 within 1s → cancels previous timer and schedules message("Hello 2") in 2s

// Call 3 within 1.5s → cancels previous timer and schedules message("Hello 3") in 2s

// ✅ Result: Only the last call executes after 2 seconds of inactivity.


Good 🔥 you already implemented throttle correctly.

Now let’s build debounce properly and clearly.

🧠 Difference First (Important)
🟢 Throttle

“Run at most once every X ms”

Example:
User scrolls → run every 500ms max

🟡 Debounce

“Run only after user stops triggering for X ms”

Example:
User typing in search box → wait until they stop typing

✅ Basic Debounce (Simple Version)
export default function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

🧪 How It Works

User types → timer starts

Types again → previous timer cleared

Keeps typing → timer keeps resetting

Stops typing → function finally runs

🧠 Visual Timeline

Typing every 200ms, delay = 500ms

Type → reset
Type → reset
Type → reset
(stop)
500ms later → function runs

🔥 Advanced Debounce (Return Value + Proper Context)

This version:

Preserves this

Returns promise result

Cleaner for production

export default function debounce(fn, delay) {
  let timer;

  return function (...args) {
    const context = this;

    return new Promise((resolve) => {
      clearTimeout(timer);

      timer = setTimeout(() => {
        resolve(fn.apply(context, args));
      }, delay);
    });
  };
}

🟣 Debounce with Immediate Option (Leading)

Sometimes you want:

Run immediately first time

Then wait

Example: Login button double click prevention

export default function debounce(fn, delay, immediate = false) {
  let timer;

  return function (...args) {
    const context = this;
    const callNow = immediate && !timer;

    clearTimeout(timer);

    timer = setTimeout(() => {
      timer = null;
      if (!immediate) {
        fn.apply(context, args);
      }
    }, delay);

    if (callNow) {
      fn.apply(context, args);
    }
  };
}

🎯 Real World Examples
🔍 Search Input
const search = debounce((query) => {
  fetchResults(query);
}, 500);

🖱 Resize Event
window.addEventListener("resize", debounce(() => {
  console.log("Resized!");
}, 300));

🚀 Interview Explanation

“Debounce delays execution until the user stops triggering the event for a specified delay. It prevents unnecessary repeated function calls.”

⚡ Senior-Level Question They May Ask

Difference in one line:

Throttle → limits rate

Debounce → delays execution

Since you're preparing for Node + system design: