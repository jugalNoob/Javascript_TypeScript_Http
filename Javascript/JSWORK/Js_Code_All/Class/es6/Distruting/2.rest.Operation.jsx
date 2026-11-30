➡️ Extract only name.

let { name, gender } = data;

➡️ Extract only name and gender.

let { ...rest } = data;

➡️ Copy everything into rest.

let { name, ...rest } = data;

➡️ Take name separately and put the remaining properties into rest.

:::::::::::::::::::::

1. Pick specific properties
let { name, gender } = data;

console.log(gender);

JavaScript takes only name and gender from the object.

Equivalent to:

let name = data.name;
let gender = data.gender;

Output:

gay

Think of it as:

"Give me only the name and gender properties."


2. Copy everything using Rest Operator (...rest)
let { ...rest } = data;

console.log(rest);

Output:

{
  name: 'xxx',
  age: 415,
  gender: 'gay'
}

Since you didn't remove anything before ...rest, JavaScript puts all properties into rest.

Think of it as:

"Take everything from the object and store it in rest."



3. Take one property, put the remaining properties into rest
let { name, ...rest } = data;

console.log(name);
console.log(rest);

Output:

xxx

{
  age: 415,
  gender: 'gay'
}

What happens?

name is extracted.
Everything left goes into rest.

Visualization:

data
{
  name: 'xxx',
  age: 415,
  gender: 'gay'
}

After:

let { name, ...rest } = data;

You get:

name = 'xxx'

rest = {
  age: 415,
  gender: 'gay'
}

Think of it as:

"Give me name separately, and put all remaining properties into a new object called rest."



const user = {
  id: 1,
  name: 'Jugal',
  password: '123456'
};

const { password, ...safeUser } = user;

console.log(safeUser);