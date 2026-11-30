class MIAN {

    #password;

    constructor(name, email, password) {
        this.name = name;
        this.email = email;
        this.#password = password;
    }

    test() {
        console.log(this.email , this.#password);
    }
}

let lin = new MIAN("xxxx", "xxx@gmail.com", "12345");

lin.test();

// console.log(lin.#password); // ❌ Error