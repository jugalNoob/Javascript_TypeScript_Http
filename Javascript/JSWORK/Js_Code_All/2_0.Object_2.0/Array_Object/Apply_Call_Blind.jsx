let ob = [
  { name: 'jugal', age: 45 },
  { name: 'karan', age: 20, addres: { pin: [10, 20, 30] } },
  { name: 'anku', age: 25 }
];

function test() {
  // return this.ob[0].name;
    return this[0].name;
}



console.log(test.apply(ob));