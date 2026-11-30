function* test() {
yield [10 , 20 , 30 , 40]
}

const gen = test();

console.log(gen.next().value);



function* tests() {
yield *[10 , 20 , 30 , 40]
}

const gens = tests();

console.log(gens.next().value);
console.log(gens.next().value);
