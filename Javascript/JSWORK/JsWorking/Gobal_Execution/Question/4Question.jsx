🔴 PROMISES & ASYNC / AWAIT

46. Is Promise resolution async?
→ Resolution is sync, callbacks async.

47. What does await do?
→ Pauses function, schedules continuation.

48. Does await block thread?
→ No.

49. Where does code after await go?
→ Microtask Queue.

50. How is await implemented?
→ Using Promise chaining.

51. .then() vs await speed?
→ Same.

52. Can Promise callbacks be delayed?
→ Yes, by blocking stack or starvation.

53. Promise inside Promise?
→ Microtasks queue up sequentially.

54. What is Promise chaining?
→ Each .then() schedules a microtask.

55. Why infinite Promise recursion starves?
→ Microtasks refill themselves.

56. Promise.resolve() vs new Promise()?
→ resolve() is synchronous shortcut.