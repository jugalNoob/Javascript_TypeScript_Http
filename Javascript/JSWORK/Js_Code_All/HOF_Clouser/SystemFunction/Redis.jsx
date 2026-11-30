9️⃣ Full Redis-Centric System Flow
Example: API Request
Request
  ↓
Rate Limiter (Redis INCR)
  ↓
Auth Session (Redis GET)
  ↓
Cache (Redis GET)
  ↓
DB
  ↓
Cache SET (Redis)
  ↓
Event Publish (Redis Stream)


🔥 Every Redis usage = one of your function patterns.

🎯 Interview Gold Line (Redis)

“Redis is commonly used as a distributed closure to store state, a decorator to add caching and rate limiting, and an event system via pub/sub or streams.”

Say this once — interviewer smiles 😄

🧠 Final Mental Map
Closure        → Redis key
Memoization   → Redis cache
Decorator     → Redis around DB
Callback      → Pub/Sub, Streams
HOF           → Cache wrappers
State         → TTL + Atomic ops
