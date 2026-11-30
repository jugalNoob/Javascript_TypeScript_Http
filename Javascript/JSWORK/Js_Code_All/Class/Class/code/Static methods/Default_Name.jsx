class Users {
    static defaultName = "xx";

    constructor(email) {
        this.name = Users.defaultName;
        this.email = email;
    }
}

let link = new Users("jugal@example.com");
console.log(link);