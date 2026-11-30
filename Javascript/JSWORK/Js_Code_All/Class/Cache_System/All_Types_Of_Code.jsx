1. ttl is never used

You pass

new cacheSystem(3000)

but inside setCache() you wrote

let timer = Date.now() + 2000;

Instead use

let timer = Date.now() + this.ttl;
2. setCache() should accept value

Instead of

setCache(key)

make

setCache(key, value)

Example

cache.setCache("user:1", {
    name: "Jugal",
    age: 24
});
3. Return value instead of console

Instead of

console.log(get.obj)

return

return get.obj;

The caller decides what to do.

let user = cache.getCache("user:1");

console.log(user);
Better version
class CacheSystem {

    constructor(ttl = 5000) {
        this.cache = new Map();
        this.ttl = ttl;
    }

    setCache(key, value) {

        this.cache.set(key, {
            value,
            expiry: Date.now() + this.ttl
        });

    }

    getCache(key) {

        const data = this.cache.get(key);

        if (!data) return null;

        if (Date.now() > data.expiry) {

            this.cache.delete(key);

            return null;
        }

        return data.value;
    }

}

Usage

const cache = new CacheSystem(3000);

cache.setCache("user1", {
    name: "Jugal",
    age: 24
});

console.log(cache.getCache("user1"));
Advanced Improvement 1 : Custom TTL

Sometimes every key has different TTL.

setCache(key, value, ttl = this.ttl) {

    this.cache.set(key, {
        value,
        expiry: Date.now() + ttl
    });

}

Example

cache.setCache("otp", otp, 60000);

cache.setCache("profile", profile, 3600000);

cache.setCache("token", token, 300000);
Advanced Improvement 2 : Delete method
delete(key){

    return this.cache.delete(key);

}
Advanced Improvement 3 : Clear cache
clear(){

    this.cache.clear();

}
Advanced Improvement 4 : has()
has(key){

    return this.cache.has(key);

}
Advanced Improvement 5 : Size
size(){

    return this.cache.size;

}
Advanced Improvement 6 : Auto Cleanup

Currently expired keys remain until someone accesses them.

A better approach is

setInterval(() => {

    const now = Date.now();

    for (const [key, value] of this.cache) {

        if (now > value.expiry) {
            this.cache.delete(key);
        }

    }

}, 5000);

This periodically removes expired entries.

Advanced Improvement 7 : LRU Cache

Suppose maximum size is

1000

When inserting the 1001st key

A
B
C
D
E

Remove

A

because it is the least recently used.

This is how caches like Redis and browsers often manage memory under certain eviction policies.

Advanced Improvement 8 : Cache Statistics

Maintain counters.

this.hit = 0;

this.miss = 0;

During get

if(data){

    this.hit++;

}else{

    this.miss++;

}

Useful for monitoring cache effectiveness.

Advanced Improvement 9 : Refresh TTL (Sliding Expiration)

Whenever a key is accessed

Current TTL

10 sec

User accesses after

8 sec

Reset TTL again

10 sec
data.expiry = Date.now() + this.ttl;

This is called sliding expiration.

Advanced Improvement 10 : Promise Cache

For database requests

User
      │
      ▼
Cache
      │
Miss
      ▼
MongoDB
      │
Result
      ▼
Store in Cache
async getOrSet(key, callback){

    const value = this.getCache(key);

    if(value) return value;

    const result = await callback();

    this.setCache(key, result);

    return result;

}

Usage

const users = await cache.getOrSet("users", async () => {
    return await User.find();
});
Advanced Improvement 11 : Event Emitter

Emit events when cache activity occurs.

cache.on("expired", key => {});
cache.on("set", key => {});
cache.on("delete", key => {});

This is useful for logging and metrics.