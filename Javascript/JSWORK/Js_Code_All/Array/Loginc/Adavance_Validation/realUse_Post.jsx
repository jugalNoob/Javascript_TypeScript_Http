// let data={name:'jugal' , age:14} 
// .every(e=>  'name' in e && 'age' in e)
// console.log(data)


const users = [
    { name: "John", age: 20 },
    { name: "Sam", age: 25 }
];

const valid = users.every(user =>
    "name" in user &&
    "age" in user
);

console.log(valid);