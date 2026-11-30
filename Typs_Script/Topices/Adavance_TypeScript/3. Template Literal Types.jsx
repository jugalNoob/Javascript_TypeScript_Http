3. Template Literal Types

Create new string types.

type Direction = "left" | "right";

Now create events.

type Event = `${Direction}-click`;

Allowed values

let a: Event = "left-click";

let b: Event = "right-click";

Not allowed

let c: Event = "top-click";

❌ Error

Another example

type User = "admin" | "guest";

type Permission = `can-${User}`;

Output

"can-admin"

"can-guest"