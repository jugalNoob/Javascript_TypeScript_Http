
📘 JavaScript Object Methods (Full Table)
1. Core Object Methods

| Method                 | Purpose                  | Example                         | Output        |
| ---------------------- | ------------------------ | ------------------------------- | ------------- |
| `Object.keys()`        | Get all keys             | `Object.keys({a:1,b:2})`        | `["a","b"]`   |
| `Object.values()`      | Get all values           | `Object.values({a:1,b:2})`      | `[1,2]`       |
| `Object.entries()`     | Get key-value pairs      | `Object.entries({a:1})`         | `[["a",1]]`   |
| `Object.assign()`      | Merge objects            | `Object.assign({}, a,b)`        | merged object |
| `Object.fromEntries()` | Convert entries → object | `Object.fromEntries([["a",1]])` | `{a:1}`       |


2. Object Protection Methods


| Method                       | Purpose                    | Behavior                |
| ---------------------------- | -------------------------- | ----------------------- |
| `Object.freeze()`            | Fully lock object          | ❌ add ❌ update ❌ delete |
| `Object.seal()`              | Lock structure             | ❌ add ❌ delete ✔ update |
| `Object.preventExtensions()` | Stop adding new properties | ❌ add ✔ update ✔ delete |
| `Object.isFrozen()`          | Check frozen               | returns boolean         |
| `Object.isSealed()`          | Check sealed               | returns boolean         |
| `Object.isExtensible()`      | Check extensible           | returns boolean         |



3. Object Creation Methods


| Method            | Purpose                      | Example                |
| ----------------- | ---------------------------- | ---------------------- |
| `Object.create()` | Create object with prototype | `Object.create(proto)` |
| `new Object()`    | Create empty object          | `new Object()`         |
| Object literal    | Most common                  | `{ name: "jugal" }`    |


4. Property Control Methods (Advanced)

| Method                               | Purpose                             | Example                |
| ------------------------------------ | ----------------------------------- | ---------------------- |
| `Object.defineProperty()`            | Define single property with control | configurable, writable |
| `Object.defineProperties()`          | Define multiple properties          | batch define           |
| `Object.getOwnPropertyDescriptor()`  | Get property details                | returns descriptor     |
| `Object.getOwnPropertyDescriptors()` | All descriptors                     | full object info       |





5. Prototype Methods
| Method                    | Purpose       | Example                             |
| ------------------------- | ------------- | ----------------------------------- |
| `Object.getPrototypeOf()` | Get prototype | `Object.getPrototypeOf(obj)`        |
| `Object.setPrototypeOf()` | Set prototype | `Object.setPrototypeOf(obj, proto)` |





6. Utility / Helper Methods
| Method             | Purpose            | Example                   |
| ------------------ | ------------------ | ------------------------- |
| `hasOwnProperty()` | Check own property | `obj.hasOwnProperty("a")` |
| `Object.hasOwn()`  | Modern safe check  | `Object.hasOwn(obj,"a")`  |
| `toString()`       | Convert to string  | `[object Object]`         |
| `valueOf()`        | Primitive value    | internal conversion       |


7. JSON Methods (Important in Node.js)

| Method             | Purpose         | Example               |
| ------------------ | --------------- | --------------------- |
| `JSON.stringify()` | Object → string | `JSON.stringify(obj)` |
| `JSON.parse()`     | String → object | `JSON.parse(str)`     |


8. ES6+ Modern Methods


| Method                    | Purpose          | Example             |
| ------------------------- | ---------------- | ------------------- |
| `Object.fromEntries()`    | entries → object | `[["a",1]] → {a:1}` |
| Optional chaining (`?.`)  | safe access      | `obj?.user?.name`   |
| Nullish coalescing (`??`) | default value    | `age ?? 18`         |





⚡ Interview Summary (Very Important)
Most Asked Methods
Object.keys()
Object.values()
Object.entries()
Object.assign()
Object.freeze()
Object.seal()
Object.create()
JSON.stringify()
JSON.parse()

⚡ Quick Memory Trick
keys → keys
values → values
entries → both
assign → merge
freeze → lock full
seal → lock structure
create → prototype

