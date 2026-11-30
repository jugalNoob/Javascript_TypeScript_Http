Senior-Level Promise Topics

After mastering the above, the next advanced areas are:

Promise chaining
Promise combinators (all, allSettled, race, any)
Event Loop internals
Microtask Queue vs Macrotask Queue
Async Iterators (for await...of)
Custom Promise implementation
Concurrency limiting (running only N promises at a time)
Cancellation with AbortController
Retry patterns with exponential backoff
Async generators



Most common interview traps
map(async ...) → returns Promises.
forEach(async ...) doesn't wait.
Promise.all() fails fast.
Promise.race() can reject first.
Promise.any() throws AggregateError if all fail.
Event loop order (Promise.then vs setTimeout).
Async functions always return a Promise.
Parallel (Promise.all) vs sequential (await one by one).

If you master these 8 topics, you'll handle the majority of tricky async/Promise interview questions.