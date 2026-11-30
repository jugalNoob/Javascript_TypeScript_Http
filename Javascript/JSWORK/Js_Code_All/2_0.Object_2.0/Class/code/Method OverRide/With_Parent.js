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