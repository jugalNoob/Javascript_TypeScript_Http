1️⃣ First Code — createCounter()
function createCounter() {
  let count = 0; // private

  return {
    increment() {
      count++;
      return count;
    },
    get() {
      return count;
    }
  };
}

const counter = createCounter();
counter.increment(); // 1
counter.increment(); // 2
console.log(counter.get()); // 2

🔍 How it works:

count is private inside the function (closure).

increment() → increases count by 1

get() → reads the current count

You cannot decrease count because no method exists for that.

Behavior:

Only increment + read allowed

Count is hidden, safely managed

Example output:

counter.increment() → 1
counter.increment() → 2
counter.get()       → 2

2️⃣ Second Code — outer()
function outer() {
  let x = 0;
  return {
    pules: function() {
      return ++x;
    },
    mines: function() {
      return --x;
    }    
  };
}

const counter = outer();
console.log(counter.pules()); // 1
console.log(counter.pules()); // 2
console.log(counter.pules()); // 3
console.log(counter.mines()); // 2

🔍 How it works:

x is private inside outer() (closure)

pules() → increments x (++x)

mines() → decrements x (--x)

You can both increase and decrease the counter

Behavior:

Flexible counter (up & down)

Example output:

pules() → 1
pules() → 2
pules() → 3
mines() → 2

🧠 Main Differences


🧠 Main Differences




| Feature   | `createCounter()`         | `outer()`                                       |
| --------- | ------------------------- | ----------------------------------------------- |
| Increment | ✅ `increment()`           | ✅ `pules()`                                     |
| Decrement | ❌ None                    | ✅ `mines()`                                     |
| Getter    | ✅ `get()`                 | ❌ implicit (returns new value from pules/mines) |
| Use Case  | Safe + controlled counter | Flexible up/down counter                        |
| Naming    | Clear semantic methods    | Custom names (`pules`, `mines`)                 |



✅ Key Takeaway

Both use closures to keep state private, but the difference is:

First → one-way counter (increment only)

Second → two-way counter (increment & decrement)



