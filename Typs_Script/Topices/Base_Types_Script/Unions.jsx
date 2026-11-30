| Union Type               | Meaning                                   |
| ------------------------ | ----------------------------------------- |
| `string \| number`       | Value can be a string or a number         |
| `User \| Admin`          | Object can match either `User` or `Admin` |
| Access unique properties | First narrow the type (e.g. using `in`)   |
| Access shared properties | Safe without narrowing                    |

#

1. Basic Union Type
let value: string | number;

value = "Jugal"; // ✅
value = 100;     // ✅
value = true;    // ❌ Error

Here:

string | number

means:

"This variable can be either a string OR a number."

2. Union with Object Types

Your example:

type User = {
    na: string;
};

This is just one object type.

let user: User = {
    na: "Jugal"
};

Now let's make a union.

type User = {
    na: string;
};

type Admin = {
    id: number;
};

let person: User | Admin;

Now person can store either a User object or an Admin object.

person = {
    na: "Jugal"
}; // ✅ User

person = {
    id: 10
}; // ✅ Admin

But this is not allowed:

person = {
    age: 20
};

❌ Error

Because age matches neither User nor Admin.

3. Union with Different Properties
type User = {
    name: string;
};

type Student = {
    roll: number;
};

let data: User | Student;

Allowed:

data = {
    name: "Jugal"
};

data = {
    roll: 101
};

Not allowed:

data = {
    age: 22
};
4. Reading Properties
type User = {
    name: string;
};

type Student = {
    roll: number;
};

let data: User | Student;

console.log(data.name);

❌ Error

Why?

Because TypeScript doesn't know whether data is a User or a Student.

If data is

{
   roll: 10
}

then

data.name

doesn't exist.

5. Type Narrowing

You must check first.

type User = {
    name: string;
};

type Student = {
    roll: number;
};

let data: User | Student;

if ("name" in data) {
    console.log(data.name);
} else {
    console.log(data.roll);
}

Output depends on which object is stored.

6. Another Example
type Cat = {
    meow: () => void;
};

type Dog = {
    bark: () => void;
};

let pet: Cat | Dog;

Checking:

if ("meow" in pet) {
    pet.meow();
} else {
    pet.bark();
}
7. Shared Properties
type User = {
    name: string;
    age: number;
};

type Employee = {
    name: string;
    salary: number;
};

let person: User | Employee;

Both types have name.

So this is safe:

console.log(person.name);

But this is not:

console.log(person.salary);

❌ Error

Because User doesn't have salary.

8. Visual Flow
                person
                   |
          ------------------
          |                |
       User             Admin
      {name}            {id}

person can hold ONLY one of them at a time.
9. Real-world Example
type Success = {
    success: true;
    data: string;
};

type ErrorResponse = {
    success: false;
    message: string;
};

let response: Success | ErrorResponse;

response = {
    success: true,
    data: "Login Successful"
};

response = {
    success: false,
    message: "Invalid Password"
};

Checking:

if (response.success) {
    console.log(response.data);
} else {
    console.log(response.memessage);
}

This pattern is very common in APIs.