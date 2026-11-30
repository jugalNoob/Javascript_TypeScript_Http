// // function greeting() {
// //   throw 'Hello world!';
// // }

// // function sayHi() {
// //   try {
// //     const data = greeting();
// //     console.log('It worked!', data);
// //   } catch (e) {
// //     console.log('Oh no an error:', e);
// //   }
// // }

// // sayHi();


// // const numbers = [1, 2, 3, 4, 5];
// // const [y] = numbers;

// // console.log(y);



// // let person = { name: 'Lydia' };
// // const members = [person];
// // person = null;
// // console.log(members);



// // let a = 3;
// // let b = new Number(3);
// // let c = 3;

// // console.log(a == b);
// // console.log(a === b);
// // console.log(b === c);



// // var num = 8;
// // var num = 10;

// // console.log(num);
// // A: 8
// // B: 10
// // C: SyntaxError
// // D: ReferenceError
// // Answer

// // Answer: B
// // With the var keyword, you can declare multiple variables with 
// // the same name. The variable will then hold the latest value.



// // const obj = { a: 'one', b: 'two', a: 'three' };
// // console.log(obj);
// // A: { a: "one", b: "two" }
// // B: { b: "two", a: "three" }
// // C: { a: "three", b: "two" }
// // D: SyntaxError
// // Answer

// // Answer: C
// // If you have two keys with the same name, the key will be replaced. 
// // It will still be in its first position, but with the last specified value.



// // const { name: myName } = { name: 'Lydia' };

// // console.log(name);


// const list = [1 + 2, 1 * 2, 1 / 2];
// console.log(list);


// const person = {
//   name: 'Lydia',
//   age: 21,
// };

// let city = person.city;
// city = 'Amsterdam';

// console.log(person);


// function checkAge(age) {
//   if (age < 18) {
//     const message = "Sorry, you're too young.";
//   } else {
//     const message = "Yay! You're old enough!";
//   }

//   return message;
// }

// console.log(checkAge(21));


// console.log('I want pizza'[0]);


// function sum(num1, num2 = num1) {
//   console.log(num1 + num2);
// }

// sum(10);


// let newList = [1, 2, 3].push(4);

// console.log(newList.push(5));

// function getItems(fruitList, ...args, favoriteFruit) {
//   return [...fruitList, ...args, favoriteFruit]
// }

// getItems(["banana", "apple"], "pear", "orange")



// function nums(a, b) {
//   if (a > b) console.log('a is bigger');
//   else console.log('b is bigger');
//   return;
//   a + b;
// }

// console.log(nums(4, 2));
// console.log(nums(1, 2));



// const info = {
//   [Symbol('a')]: 'b',
// };

// console.log(info);
// console.log(Object.keys(info));



// const getList = ([x, ...y]) => [x, y]
// const getUser = user => { name: user.name, age: user.age }

// const list = [1, 2, 3, 4]
// const user = { name: "Lydia", age: 21 }

// console.log(getList(list))
// console.log(getUser(user))

// // 🎉✨ This is my 100th question! ✨🎉

// const output = `${[] && 'Im'}possible!
// You should${'' && `n't`} see a therapist after so much JavaScript lol`;



// const myPromise = () => Promise.resolve('I have resolved!');

// function firstFunction() {
//   myPromise().then(res => console.log(res));
//   console.log('second');
// }

// async function secondFunction() {
//   console.log(await myPromise());
//   console.log('second');
// }

// firstFunction();
// secondFunction();


// Promise.resolve(5);



// function compareMembers(person1, person2 = person) {
//   if (person1 !== person2) {
//     console.log('Not the same!');
//   } else {
//     console.log('They are the same!');
//   }
// }

// const person = { name: 'Lydia' };

// compareMembers(person);



// const colorConfig = {
//   red: true,
//   blue: false,
//   green: true,
//   black: true,
//   yellow: false,
// };

// const colors = ['pink', 'red', 'blue'];

// console.log(colorConfig.colors[1]);


// console.log('❤️' === '❤️');

// console.log(`${(x => x)('I love')} to program`);



// let config = {
//   alert: setInterval(() => {
//     console.log('Alert!');
//   }, 1000),
// };

// config = null;



// function sumValues(x, y, z) {
//   return x + y + z;
// }


// C: sumValues(...[1, 2, 3])




// const person = {
//   firstName: 'Lydia',
//   lastName: 'Hallie',
//   pet: {
//     name: 'Mara',
//     breed: 'Dutch Tulip Hound',
//   },
//   getFullName() {
//     return `${this.firstName} ${this.lastName}`;
//   },
// };

// console.log(person.pet?.name);
// console.log(person.pet?.family?.name);
// console.log(person.getFullName?.());
// console.log(member.getLastName?.());


// const name = 'Lydia Hallie';

// console.log(!typeof name === 'object');
// console.log(!typeof name === 'string');


// onst add = x => y => z => {
//   console.log(x, y, z);
//   return x + y + z;
// };

// add(4)(5)(6);



// const myFunc = ({ x, y, z }) => {
//   console.log(x, y, z);
// };

// myFunc({1, 2, 3});