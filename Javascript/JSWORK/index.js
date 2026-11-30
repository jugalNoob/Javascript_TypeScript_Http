






// const names='jugal sharma'
// console.log(names)
// {
// const name='jugal'
// console.log(name)
// }


// function sayHi() {
//   console.log(name);
//   console.log(age);
//   var name = 'Lydia'; // 
//   let age = 21; // tdz
// }

// sayHi();


// let a = 3;
// let b = new Number(3);
// let c = 3;

// console.log(a == b);
// console.log(a === b);
// console.log(b === c);



// function checkAge(data) {
//   if (data === { age: 18 }) {
//     console.log('You are an adult!');
//   } else if (data == { age: 18 }) {
//     console.log('You are still an adult.');
//   } else {
//     console.log(`Hmm.. You don't have an age I guess`);
//   }
// }

// checkAge({ age: 18 });


// const sum = eval('10*10+5');

// console.log( sum)



// var num = 8;
// var num = 10;

// console.log(num);


// const obj = { a: 'one', b: 'two', a: 'three' };
// console.log(obj);


// let a;
// console.log(a);
// console.log(Boolean(0))


// for (let i = 1; i < 5; i++) {
//   if (i === 3) continue;
//   console.log(i);
// }



// const a = {};
// const b = { key: 'b' };
// const c = { key: 'c' };

// a[b] = 123;
// a[c] = 456;

// console.log(a[b]);


// console.log(typeof typeof 1);


// [[0, 1], [2, 3]].reduce(
//   (acc, cur) => {
//     return acc.concat(cur);
//   },
//   [1, 2],
// );

// [1, 2, 3, 4].reduce((x, y) => console.log(x, y));



// console.log(Number(2) === Number(2));
// console.log(Boolean(false) === Boolean(false));
// console.log(Symbol('foo') === Symbol('foo'));



// async function getData() {
//   return await Promise.resolve('I made it!');
// }

// const data = getData();
// console.log(data);

// console.log('I want pizza'[0]);


// function sum(num1, num2 = num1) {
//   console.log(num1 + num2);
// }

// sum(10);



// let newList = [1, 2, 3].push(4);

// console.log(newList.push(5));



// function nums(a, b) {
//   if (a > b) console.log('a is bigger');
//   else console.log('b is bigger');
//   return
//   a + b;
// }

// console.log(nums(4, 2));
// console.log(nums(1, 2));


// // A | SyntaxErrorB | ReferenceErrorC | TypeErrorD | undefined



// const one = false || {} || null;
// const two = null || false || '';
// const three = [] || 0 || true;

// console.log(one, two, three);




// function* generatorOne() {
//   yield ['a', 'b', 'c'];
// }

// function* generatorTwo() {
//   yield* ['a', 'b', 'c'];
// }

// const one = generatorOne();
// const two = generatorTwo();

// console.log(one.next().value);
// console.log(two.next().value);




// console.log(`${(x => x)('I love')} to program`);


// const name = 'Lydia Hallie';

// console.log(!typeof name === 'object');
// console.log(!typeof name === 'string');



// const myFunc = ({ x, y, z }) => {
//   console.log(x, y, z);
// };

// myFunc(1, 2, 3);




// const promise1 = Promise.resolve('First')
// const promise2 = Promise.resolve('Second')
// const promise3 = Promise.reject('Third')
// const promise4 = Promise.resolve('Fourth')

// const runPromises = async () => {
//     const res1 = await Promise.all([promise1, promise2])
//     const res2  = await Promise.all([promise3, promise4])
//     return [res1, res2]
// }

// runPromises()
//     .then(res => console.log(res))
//     .catch(err => console.log(err))



    var xx = true + true + true * 3;
print(xx , 'kio')