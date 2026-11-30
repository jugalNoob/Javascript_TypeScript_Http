Interview-level roadmap

Since you're preparing for backend interviews, I recommend building your cache in this progression:

✅ Basic Map cache with TTL (what you've done)
✅ Lazy expiration (delete on access)
✅ Background cleanup using setInterval
✅ Custom TTL per key
✅ LRU eviction using a doubly linked list + Map (O(1))
✅ Cache hit/miss statistics
✅ getOrSet() helper for MongoDB/API queries
✅ Promise deduplication (avoid cache stampede)
✅ Sliding expiration
✅ Redis-backed distributed cache for multiple Node.js instances





Advanced Improvement 12 : Redis-like Commands

You can design methods similar to Redis:

SET(key, value)

GET(key)

DEL(key)

EXPIRE(key)

TTL(key)

EXISTS(key)

FLUSHALL()

INCR(key)

DECR(key)

MGET(keys)

MSET(data)
Interview-level roadma