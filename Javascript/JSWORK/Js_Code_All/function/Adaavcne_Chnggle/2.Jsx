11. setTimeout with let


for (let i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 0);
}
Output
0
1
2

let creates a new 
binding each iteration.

12. IIFE


(function() {
  console.log("Hello");
})();
Output
Hello

Runs immediately.

13. HOF


function test(){
    return function(){
        console.log('jugal')
    }
}
console.log(test())
console.log(test()())



function outer() {
  return function() {
    return "Hello";
  };
}

console.log(outer()());


Output
Hello


14. this in Normal Function

const obj = {
  name: "Jugal",

  show: function() {
    console.log(this.name);
  }
};

obj.show();
Output
Jugal


20:: GET function 

const obj = {
  name: "Jugal",


  get  getfunc () {
    
    return this.name
  }

}
console.log(obj.getfunc)





15. this in Arrow Function
const obj = {
  name: "Jugal",

  show: () => {
    console.log(this.name);
  }
};

obj.show();
Output
undefined

Arrow function doesn't get this from obj.

16. call()


call() is just a built-in way to invoke a function with a specific this value.

Syntax
func.call(thisArg, arg1, arg2, arg3);

Example:

function greet(city) {
  console.log(`Hi ${this.name} from ${city}`);
}

greet.call({ name: "Jugal" }, "Delhi");

Output:

Hi Jugal from Delhi

Interview answer:

call() works because it immediately invokes the
 function and explicitly binds this to the object
  passed as the first argument. In 
  test.call({ name: "Jugal" }), this inside 
  test() refers to { name: "Jugal" }, so this.name is "Jugal".




17. bind()


function test() {

  console.log(this.name);

}

const fn = test.bind({ name: "Jugal" });

fn();


Output

Jugal



18. Constructor Function

Visual Representation


new User("Jugal")

        ↓

Create {}

        ↓

this = {}

        ↓

this.name = "Jugal"

        ↓

{
  name: "Jugal"
}

Assigned to:

const u = {
  name: "Jugal"
};

Therefore:

console.log(u.name);

prints:

Jugal
Output
Jugal


19. Arrow Function as Constructor


const User = (name) => {
  this.name = name;


};

new User("Jugal");



Output
TypeError

Arrow functions cannot be used with new.

20. Famous Interview Question


function test() {
  return
  {
    name: "Jugal"
  };
}

console.log(test());


Output
undefined

JavaScript automatically inserts 
a semicolon:

function test() {
  return;
  {
    name: "Jugal";
  }
}

Senior-Level Tricky Question


function test() {
  console.log(test === arguments.callee);
}

test();
Output (non-strict mode)
true

arguments.callee refers to the currently executing function.

Top 5 Most Asked Function Interview Questions
Difference between Function Declaration and Function Expression.
Difference between Arrow Function and Normal Function.
What is Closure?
What is Callback and Callback Hell?
Difference between call(), apply(), and bind().

These appear very frequently in Node.js and JavaScript interviews.