
const messages = [
  { name: 'jugal' }
];

let search = 'jugal';

const main = messages.filter((e) => {
  return typeof e.name === 'string' &&
    e.name.includes(search);
});

if (main.length === 0) {
  console.log('search not found');
} else {
  console.log(main, 'search');
}