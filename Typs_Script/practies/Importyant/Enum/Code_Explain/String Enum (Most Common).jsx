String Enum (Most Common)

Instead of numbers

enum Role {

    Admin = "ADMIN",

    User = "USER",

    Guest = "GUEST"
}

Use

console.log(Role.Admin);

Output

ADMIN

This is the style most backend projects use.



Example
enum Status {

    Success = "SUCCESS",

    Error = "ERROR",

    Loading = "LOADING"
}

let state = Status.Success;

console.log(state);

Output

SUCCESS
Using Enum in Conditions
enum Role {

    Admin = "ADMIN",

    User = "USER"
}

let currentRole = Role.Admin;

if (currentRole === Role.Admin) {

    console.log("Welcome Admin");

} else {

    console.log("Welcome User");
}

Output

Welcome Admin