1. Simple function call
function message() {
    throw new Error("jugal");
}

try {
    message();
} catch (error) {
    console.log(error.message);
}

This works.

But imagine you have 10 functions:

message();
login();
payment();
sendEmail();
getUser();
deleteUser();

You would need to write try/catch again and again:

try {
    message();
} catch (error) {}

try {
    login();
} catch (error) {}

try {
    payment();
} catch (error) {}

That's repetitive.



::: ---------- ::: 

2. Higher-order function solves this

You write the error handling one time:

function main(fn) {
    return function() {
        try {
            return fn();
        } catch (error) {
            console.log(error.message);
        }
    };
}

Now you can reuse it:

let safeMessage = main(message);
let safeLogin = main(login);
let safePayment = main(payment);

Then:

safeMessage();
safeLogin();
safePayment();

Each function gets the same error handling.