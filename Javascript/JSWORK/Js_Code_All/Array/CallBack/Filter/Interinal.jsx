Important rule

filter() does not care what value you return.

It only cares:

Truthy  -> Keep
Falsy   -> Remove


Important rule

filter() does not care what value you return.

It only cares:

Truthy  -> Keep
Falsy   -> Remove



0        -> remove
false    -> remove
null     -> remove
undefined-> remove

1        -> keep
100      -> keep
"hello"  -> keep
[]       -> keep
{}       -> keep







Think of filter() as a security guard at a gate.

For every element, the guard asks:

Should I keep this element?

If the callback returns:

true

➡️ Keep it

If the callback returns:

false

➡️ Remove it

Example 1
let data = [10, 20, 30, 40];

let result = data.filter(ele => ele > 20);

console.log(result);
Step-by-step
10 > 20  // false ❌ remove
20 > 20  // false ❌ remove
30 > 20  // true  ✅ keep
40 > 20  // true  ✅ keep

Result:

[30, 40]
Example 2
let data = [10, 20, 30, 40];

let result = data.filter(ele => ele == 10);

Checks:

10 == 10  // true  ✅
20 == 10  // false ❌
30 == 10  // false ❌
40 == 10  // false ❌

Result:

[10]



Why does this work?

Because filter() internally behaves like:

let result = [];

for (let ele of data) {
  if (ele == 10) {
    result.push(ele);
  }
}

Result:

[10]
Your confusion

You wrote:

let data = [10, 20, 30, 40]
  .filter(ele => ele * 2);

console.log(data);

Let's see what filter() receives.

First element
10 * 2

returns:

20

filter() asks:

Is 20 truthy?

Yes ✅

Keep 10

Second element
20 * 2

returns:

40

Truthy ✅

Keep 20

Third element
30 * 2

returns:

60

Truthy ✅

Keep 30

Fourth element
40 * 2

returns:

80

Truthy ✅

Keep 40

Result:

[10, 20, 30, 40]

Nothing is removed.

Important rule

filter() does not care what value you return.

It only cares:

Truthy  -> Keep
Falsy   -> Remove