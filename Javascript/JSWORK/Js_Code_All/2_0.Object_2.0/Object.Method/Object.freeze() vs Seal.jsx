| Operation       | Normal Object | seal() | freeze() |
| --------------- | ------------- | ------ | -------- |
| Add Property    | ✅             | ❌      | ❌        |
| Delete Property | ✅             | ❌      | ❌        |
| Update Property | ✅             | ✅      | ❌        |


Normal Object
let user = {
  name: "jugal",
  age: 45
};

You can do everything:

user.name = "anku";  // update
user.city = "Delhi"; // add
delete user.age;     // delete

✅ Add
✅ Update
✅ Delete

Object.seal()
let user = {
  name: "jugal",
  age: 45
};

Object.seal(user);

Now:

Update Existing Property
user.name = "anku";

✅ Allowed

Add New Property
user.city = "Delhi";

❌ Not allowed

Delete Property
delete user.age;

❌ Not allowed

Result
{
  name: "anku",
  age: 45
}
Easy Memory
Object.seal()

✅ Update
❌ Add
❌ Delete

Think:

The object is sealed.
You can change what's inside,
but you cannot add or remove fields.
Object.freeze()
let user = {
  name: "jugal",
  age: 45
};

Object.freeze(user);

Now:

Update
user.name = "anku";

❌ Not allowed

Add
user.city = "Delhi";

❌ Not allowed

Delete
delete user.age;

❌ Not allowed

Result
{
  name: "jugal",
  age: 45
}

No changes.

Easy Memory
Object.freeze()

❌ Update
❌ Add
❌ Delete

Think:

Frozen = completely locked