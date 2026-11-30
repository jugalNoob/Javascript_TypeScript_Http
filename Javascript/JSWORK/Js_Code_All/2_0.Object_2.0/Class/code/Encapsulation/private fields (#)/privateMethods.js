class User {

    #validate() {
        console.log("Validating...");
    }

    login() {
        this.#validate();
        console.log("Login");
    }
}

let user = new User();

user.login();       // ✅
user.#validate();   // ❌