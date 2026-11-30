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