.

🟣 PERFORMANCE & PITFALLS

71. What blocks event loop?
→ CPU-heavy sync code.

72. Long loop effect?
→ Delays async execution.

73. Detect event loop lag?
→ Measure delay between ticks.

74. CPU vs Event Loop starvation?
→ CPU blocks stack; starvation blocks queues.

75. Worker Threads?
→ Offload CPU work.


76. Why heavy JSON parsing bad?

→ Blocks stack.

77. Timer drift?
→ Stack busy causes delay.

78. Backpressure?
→ Async overload handling.

79. GC effect?
→ Can pause execution.

80. Non-blocking API design?
→ Async I/O, batching, workers.