Correct WeakMap
let user = { id: 1 };

let weakMap = new WeakMap();

weakMap.set(user, "Admin");

console.log(weakMap.get(user));

✅ Works

Why No Iteration?

Suppose:

let weakMap = new WeakMap();

let user = { name: "jugal" };

weakMap.set(user, "Admin");

Later:

user = null;

The garbage collector may remove the key at any time.

Because keys can disappear automatically, JavaScript does not allow:

weakMap.keys()
weakMap.values()
weakMap.entries()
weakMap.size

Otherwise the result could change unexpectedly while iterating.