let data = [{ name: 'jugal' }, { name: 'karan' }];

let main = Object.entries(data);

console.log(main);
console.log(main[1]);
console.log(main[1].name);

const upper = main.map(([key, value]) => {
  return value.name.toUpperCase();
});

console.log(upper);




//single use Function

const upper = data.map((e) => e.name.toUpperCase());


let obj={name:'jugal' , second:'karan'}