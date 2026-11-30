let str = "hello world from js";
let camel = str
  .split(' ')
  .map((w,i) => i ? w[0].toUpperCase() + w.slice(1) : w)
  .join('');
console.log(camel); // helloWorldFromJs