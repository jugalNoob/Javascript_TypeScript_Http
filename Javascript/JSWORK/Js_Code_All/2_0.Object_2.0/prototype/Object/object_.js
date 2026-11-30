Object.prototype.main = function () {
  return {
    name: this.name,
    age: this.age
  };
};

const ty = {
  name: 'jugal sharma',
  age: 45
};

console.log(ty.main());
