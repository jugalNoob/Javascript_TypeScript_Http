let user = {
    name: "jugal",

    show() {
        console.log(this.name);
    }
};


::::::::::::::::::::::::::::::::::::::::::
our Example
let obj = {
    name: "jugal",
    age: 45
};

const test = () => {
    return this.age;
};

console.log(test.apply(obj));

You expected:

45

But got:

undefined

Because:

Arrow Function
      ↓
No own this
      ↓
apply(obj) ignored
      ↓
this is NOT obj

user.show();

Arrow Function
      ↓
No own this
      ↓
apply(obj) ignored
      ↓
this is NOT obj