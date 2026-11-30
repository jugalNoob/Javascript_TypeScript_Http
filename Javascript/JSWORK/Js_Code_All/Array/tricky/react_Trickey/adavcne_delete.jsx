
const messages = [
  { name: 'jugal' }
];

let search = 'jugal';

const main = messages.filter((e) => {

  return e.name !== search
});
console.log(main)

if (main.length === 0) {
  console.log('search not found');
} else {
  console.log(main, 'search');
}
::::::::::::::::::::::::::::::::::::::::



const messages = [
  { producer:'iphone' ,  },
  {producer:'laptop'}
];
let result=messages.splice(1,1,{producer:'nokia'})

console.log(result)
console.log(messages)
