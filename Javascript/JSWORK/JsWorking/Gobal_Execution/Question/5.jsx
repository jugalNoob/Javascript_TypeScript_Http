.

🔵 NODE.JS EVENT LOOP

57. Browser vs Node Event Loop?
→ Concept same, implementation differs.

58. What is libuv?
→ C++ library powering Node async I/O.

59. Node Event Loop phases?
→ timers → poll → check → close.

60. Timers phase?
→ Executes setTimeout callbacks.

61. Poll phase?
→ Handles I/O callbacks.

62. Check phase?
→ Executes setImmediate.

63. What is setImmediate()?
→ Runs after poll phase.

64. setImmediate vs setTimeout(0)?
→ Immediate runs sooner in Node.

65. What is process.nextTick()?
→ Highest priority microtask.

66. Why nextTick higher priority?
→ Designed for internal Node ops.

67. Can nextTick starve loop?
→ Yes.

68. nextTick vs Promise?
→ nextTick runs first.

69. Where fs callbacks execute?
→ Poll phase.

70. Poll phase never empty?
→ Timers & check may delay.