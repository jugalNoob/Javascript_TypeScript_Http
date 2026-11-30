console.log(user.#password);

User
┌──────────────────────────┐
│                          │
│ #password = "12345"      │ ← private
│                          │
│ showPassword()           │ ← public
│      ↓                   │
│ can access #password     │
│                          │
└──────────────────────────┘
          ↑
          │
     outside code
          │
          ✕ cannot access #password


class User {
    #password = "12345";

    showPassword() {
        console.log(this.#password);
    }
}

let user = new User();

user.showPassword();
console.log(user.password);


But this:

console.log(user.#password);

❌ causes an error.

The #password field is private.

Why use #?

Without #:

class User {
    password = "12345";
}

let user = new User();

console.log(user.password);

Anyone can access it:

user.password
      ↓
"12345"

But with:

class User {
    #password = "12345";
}

outside code cannot directly access it.

user.#password; // ❌ Error
Private field vs normal field
class User {
    name = "Jugal";
    #password = "12345";

    show() {
        console.log(this.name);
        console.log(this.#password);
    }
}

Outside:

let user = new User();

console.log(user.name);      // ✅ Jugal
console.log(user.#password); // ❌ Error

Inside:

show() {
    console.log(this.#password); // ✅
}

So:

name
 ↓
public
 ↓
can access outside


#password
 ↓
private
 ↓
only class can access