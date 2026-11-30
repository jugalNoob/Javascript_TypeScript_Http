function* test() {

  yield 10;
  yield 20;
  yield 30;

}

const gen = test();

console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next());
