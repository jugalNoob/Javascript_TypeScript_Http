🟠 TASK QUEUES

🟠 TASK QUEUES

31. What is Task Queue?
→ Queue holding callbacks ready for execution.

32. What is a Macrotask?
→ Low-priority async task.

33. Examples of Macrotasks?
→ setTimeout, setInterval, I/O callbacks.

34. What is Microtask Queue?
→ High-priority queue for Promise callbacks.

35. Examples of Microtasks?
→ .then(), await, queueMicrotask().

36. Why Promises are microtasks?
→ To ensure predictable async sequencing.

37. What is queueMicrotask()?
→ Explicitly schedule a microtask.

38. Execution priority order?

Call Stack → Microtasks → Macrotasks


39. Promise vs setTimeout?
→ Promise runs first.

40. Why microtasks run first?
→ Spec guarantees microtask completion.

41. What if microtasks never finish?
→ Event loop starvation.

42. What is starvation?

→ Macrotasks never execute.

43. Can macrotasks starve microtasks?
→ No.

44. How to yield to event loop?
→ await new Promise(r => setTimeout(r, 0))

45. Why await behaves like .then()?
→ It’s syntax sugar over Promises.