let data=[10 , 20 ]

let data1=[30 , 40]

let data3=[...data , ...data1]
console.log(data3)

let data4=[data ,data1]
console.log(data4)

let data5=[data +data1]
console.log(data5)


console.log([10 ,20] + 2)

console.log([10 ,20]-10) // this array becoma a string 

console.log('10' -10)


let key='name'

let obj={
    [key]:'jugal'
}

console.log(obj)

:::::::::::::::::::::::::::::::::::


11. Object Destructuring Defaults
const obj = {
  x: undefined,
  y: null
};


const {
  x = 10,
  y = 20,
  z = 30
} = obj;


console.log(x, y, z);
12. Rename During Destructuring
const obj = {
  name: "JS"
};


const {
  name: language
} = obj;


console.log(language);
console.log(typeof name);
13. Getter
const obj = {
  first: "Java",
  last: "Script",


  get fullName() {
    return this.first + this.last;
  }
};


console.log(obj.fullName);
console.log(typeof obj.fullName);
14. Getter + Setter
const obj = {
  _value: 10,


  get value() {
    return this._value;
  },


  set value(v) {
    this._value = v * 2;
  }
};


obj.value = 5;


console.log(obj.value);
15. Object.freeze() Trap
const obj = {
  x: 10,
  nested: {
    y: 20
  }
};


Object.freeze(obj);


obj.x = 100;
obj.nested.y = 200;


console.log(obj.x);
console.log(obj.nested.y);
16. Object.seal()
const obj = {
  x: 10
};


Object.seal(obj);


obj.x = 20;
obj.y = 30;
delete obj.x;


console.log(obj);
17. Object.keys() and Symbols
const id = Symbol("id");


const obj = {
  name: "JS",
  [id]: 101
};


console.log(Object.keys(obj));
console.log(obj[id]);
18. Property Descriptor
const obj = {};


Object.defineProperty(obj, "x", {
  value: 10,
  enumerable: false
});


console.log(obj.x);
console.log(Object.keys(obj));
19. Method this Reference Trap
const obj = {
  name: "JavaScript",


  show() {
    return this.name;
  }
};


const another = {
  name: "React",
  show: obj.show
};


console.log(obj.show());
console.log(another.show());
20. One of the Trickiest
const obj = {
  a: 1,


  get b() {
    return this.a + 1;
  }
};


const copy = {
  ...obj,
  a: 10
};


console.log(obj.b);
console.log(copy.b);