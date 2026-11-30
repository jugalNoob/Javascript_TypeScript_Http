




1. Object Reference

const a = { value: 10 };
const b = a;


b.value = 20;


console.log(a.value);
console.log(b.value);


2. Object Equality
console.log({} == {});
console.log({} === {});


const a = {};
const b = a;


console.log(a === b);


3. Shallow Copy Trap


const user = {
  name: "A",
  address: {
    city: "Delhi"
  }
};


const copy = { ...user };


copy.address.city = "Mumbai";


console.log(user.address.city);
4. Spread vs Nested Objects

const a = {
  x: 1,
  nested: { y: 2 }
};


const b = { ...a };


console.log(a === b);
console.log(a.nested === b.nested);
5. Computed Property
const key = "name";


const obj = {
  [key]: "JavaScript"
};


console.log(obj.name);
console.log(obj[key]);
6. Numeric Object Keys
const obj = {
  1: "A",
  "1": "B"
};


console.log(obj);
console.log(obj[1]);
7. Object Key Conversion
const obj = {};


const a = {};
const b = {};


obj[a] = "A";
obj[b] = "B";


console.log(obj[a]);
console.log(obj);
8. in vs hasOwn
const parent = {
  x: 10
};


const child = Object.create(parent);
child.y = 20;


console.log("x" in child);
console.log(Object.hasOwn(child, "x"));
console.log(Object.hasOwn(child, "y"));
9. Prototype Lookup
const parent = {
  value: 10
};


const child = Object.create(parent);


console.log(child.value);


child.value = 20;


console.log(child.value);
console.log(parent.value);


10. Delete Own Property


const parent = {
  x: 10
};


const child = Object.create(parent);


child.x = 20;


delete child.x;


console.log(child.x);