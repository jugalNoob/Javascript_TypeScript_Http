Date.prototype.main = function () {
  return this.getFullYear() - 1;
};

const ty = new Date();

console.log(ty.main());

Date
  ↓
Date.prototype
  ↓
custom method
  ↓
ty.main()

