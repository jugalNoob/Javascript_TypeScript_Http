class User {
    payment() {
        console.log("User payment");
    }
}

class UPI extends User {
    payment() {
        console.log("UPI payment");
        super.payment();
    }
}

let obj = new UPI();

obj.payment();


So remember:

Parent method
     ↓
Child creates SAME method name
     ↓
Method overriding
     ↓
Child version is used




// class User {
//     payment() {
//         console.log("User payment");
//     }
// }

// class UPI extends User {
//     payment() {
//         console.log("UPI payment");
//     }
// }

// let obj = new UPI();

// obj.payment();



// Because obj is a UPI object, JavaScript uses the UPI version.

// User
//  └── payment() → "User payment"

//         ↑ extends

// UPI
//  └── payment() → "UPI payment"  ← overrides
// Without overriding

// If UPI doesn't define payment():

// class User {
//     payment() {
//         console.log("User payment");
//     }
// }

// class UPI extends User {
// }

// let obj = new UPI();

// obj.payment();

// Output:

// User payment

// Because UPI doesn't have its own payment(), JavaScript goes to the parent.