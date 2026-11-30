function test(a){

}

console.log(test)
console.log(test.name)
console.log(test.length)
console.log(test.name.length)

test.name → function's name

test.length → number of declared parameters

test.name.length → number of characters in the function's name

Q 2 . 

function test(a , b){

    console.log(arguments[0])
}

test(10 , 20)


Q 3 

function test(){
    return ''
}
console.log(test() == [])
console.log(test() == '')



Q 4 

function test(){
    return true
}
console.log(test() && 1 && false )
console.log(test() || 1 || false)


3. var vs Function Declaration
console.log(typeof foo);
var foo = 10;
function foo() {}
console.log(typeof foo);


4. Closure
function outer() {
  let count = 0;
  return function () {
    return ++count;
  };
}

const a = outer();
console.log(a());
console.log(a());
console.log(a());


5. Separate Closures
function counter() {
  let count = 0;
  return () => ++count;
}

const a = counter();
const b = counter();
console.log(a());
console.log(a());
console.log(b());

6. Classic var Closure Trap
var functions = [];
for (var i = 0; i < 3; i++) {
  functions.push(function () {
    console.log(i);
  });
}

functions[0]();
functions[1]();
functions[2]();



7. let Closure
const functions = [];
for (let i = 0; i < 3; i++) {
  functions.push(() => console.log(i));
}
functions[0]();
functions[1]();
functions[2]();



8. Normal Function this
const obj = {
  name: "JS",
  show() {
    console.log(this.name);
  }
};
const fn = obj.show;
obj.show();
fn();
What is the difference?


9. Arrow Function this
const obj = {
  name: "JavaScript",


  show: () => {
    console.log(this.name);
  }
};


obj.show();

Why doesn't the arrow function get obj as this?

10. call()
function show(city) {
  console.log(this.name, city);
}


const user = {
  name: "Rahul"
};


show.call(user, "Delhi");