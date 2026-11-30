With Enum
enum Role {
    Admin,
    User,
    Guest
}

let role = Role.Admin;

console.log(role);

Output

0

Why 0?

Because TypeScript automatically assigns numbers.

Admin = 0

User = 1

Guest = 2
Number Enum
enum Role {

    Admin,

    User,

    Guest
}

console.log(Role.Admin);

console.log(Role.User);

console.log(Role.Guest);

Output

0

1

2
Give Your Own Numbers
enum Role {

    Admin = 10,

    User,

    Guest
}

Output

Admin = 10

User = 11

Guest = 12