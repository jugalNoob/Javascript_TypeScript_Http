

function* generatorOne() {
  yield ['a', 'b', 'c'];
}

function* generatorTwo() {
  yield* ['a', 'b', 'c'];
}

const one = generatorOne();
const two = generatorTwo();

console.log(one.next().value);
console.log(two.next().value);



 ----------------------->>>


 const obj={

    foo: function(){
         return this.bar
    },bar:42
}

// let fn=obj.foo
// console.log(fn())

let fn = obj.foo.bind(obj)
console.log(fn()) // 42
