al Interview Example

Store private metadata for objects.

const cache = new WeakMap();

function processUser(user) {
    if (!cache.has(user)) {
        cache.set(user, {
            createdAt: Date.now()
        });
    }

    return cache.get(user);
}

let user = { name: "jugal" };

console.log(processUser(user));

When user is no longer used:

user = null;

the cache entry can be cleaned automatically.

Easy Rule
Map
✓ Any key
✓ Iterable
✓ size available
✗ Can keep objects in memory

WeakMap
✓ Object keys only
✓ Auto cleanup by GC
✗ No iteration
✗ No size

Interview one-liner:

Map is for general key-value storage. WeakMap is for attaching data to objects without preventing those objects from being garbage collected.