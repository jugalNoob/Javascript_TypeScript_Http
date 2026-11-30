let data = [
  { name: 'jugal', roll: 45 },
  { name: 'rahul', roll: 50 },
  { name: 'amit', roll: 55 }
]


data.forEach(Object.freeze);
Object.freeze(data);

data[0].name='jugalsharma'

console.log(data);


What Object.freeze() does

It makes an object (or array) immutable:

❌ Cannot add new elements.
❌ Cannot remove elements.
❌ Cannot reassign existing elements.
