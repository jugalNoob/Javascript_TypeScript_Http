let data = [{ name: 'jugal' }, { name: 'karan' }];

let search = 'jugal';

let users = data.filter((e) => {
  return search.includes(e.name);
});

console.log(users);


let data = [{ name: 'Jugal' }, { name: 'Karan' }];

let search = 'jugal';

let users = data.filter((e) =>
  e.name.toLowerCase().includes(search.toLowerCase())
);

console.log(users);



Remember:
- search.includes(e.name) — checks whether the
 search string contains the full name.


- e.name.includes(search) — checks whether 
the name contains the search text.

For user search, e.name.includes(search) is 
usually what you want.