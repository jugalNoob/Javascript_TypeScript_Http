type User = {
  name: string | number;
  age: number;
  status: string | boolean;
};

const main: User = {
  name: "Karan",
  age: 45,
  status: true
};

console.log(main);




type Keys = "name" | "age" | "status";

type User = Record<Keys, string | number>;

const main: User = {
  name: "karan",
  age: 45,
  status: "true"
};

console.log(main);