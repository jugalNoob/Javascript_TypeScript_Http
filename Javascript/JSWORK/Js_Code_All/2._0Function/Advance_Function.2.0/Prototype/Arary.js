Array.prototype.methods = function () {
    return this[this.length - 1];
};

let arr = [10, 20, 30, 50];

console.log(arr.methods());
