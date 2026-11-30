let count = 0;

let obj = {
  get id() {
    return count++;
  }
};

console.log(obj.id);
console.log(obj.id);
console.log(obj.id);