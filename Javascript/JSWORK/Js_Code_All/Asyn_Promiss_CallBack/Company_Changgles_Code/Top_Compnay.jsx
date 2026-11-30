| Bug                 | Impact          |
| ------------------- | --------------- |
| Missing await       | silent failure  |
| Unhandled rejection | crash           |
| Race condition      | data corruption |
| Promise.all         | system stop     |
| Event loop block    | downtime        |
| Async forEach       | lost operations |
| High concurrency    | overload        |
| Kafka retry         | duplicates      |


⚡ One-line truth

👉 Async bugs don’t fail fast—they fail silently and at scale

🚀 Interview killer line

If asked:

👉 “What async bugs have you handled?”

Say:

“Common issues include race conditions, unhandled promise rejections, event loop blocking, and duplicate processing in distributed systems. These are solved using idempotency, retries with backoff, proper awaiting, and queue-based architectures.”