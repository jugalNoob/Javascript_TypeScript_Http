class CACHEsystem {

    constructor(ttl = 2000) {
        this.cache = new Map();
        this.ttl = ttl;
    }

    set(key, obj) {

        let time = Date.now() + this.ttl;

        this.cache.set(key, {
            obj,
            time
        });
    }

    get(key) {

        let value = this.cache.get(key);

        if (!value) {
            console.log("Key not found");
            return;
        }

        if (Date.now() > value.time) {

            this.cache.delete(key);

            console.log("User key deleted");

            return;
        }

        console.log(value.obj);
    }
}

let link = new CACHEsystem(3000);

let key = 12345;

let obj = {
    name: "jugal",
    gender: "male"
};

link.set(key, obj);

link.get(key);


setTimeout(()=>{

link.get(key);

},4000)