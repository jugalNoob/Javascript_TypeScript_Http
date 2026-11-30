Generic Class
class Storage<T> {
    constructor(public data: T) {}
}

const user = new Storage("Jugal");

const age = new Storage(22);

console.log(user.data);

console.log(age.data);