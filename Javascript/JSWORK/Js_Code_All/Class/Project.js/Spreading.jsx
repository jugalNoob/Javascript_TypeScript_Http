const user = {
  name: 'Jugal',
  age: 25
};

const updatedUser = {
  ...user,
  age: 26
};

Result:

{
  name: 'Jugal',
  age: 26
}

Original object remains unchanged:

console.log(user);
// { name: 'Jugal', age: 25 }

New object:

console.log(updatedUser);
// { name: 'Jugal', age: 26 }