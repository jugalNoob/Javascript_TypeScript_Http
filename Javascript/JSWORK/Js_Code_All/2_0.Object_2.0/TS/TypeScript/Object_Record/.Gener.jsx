type Gen<T, U> = {
  name: T;
  age: U;
};

const main: Gen<string, number> = {
  name: "Jugal",
  age: 22
};

console.log(main);


::::::::::::::::::::::::


type gen<T>={name:string , num:T}


const main:gen<number>={name:'jugal' ,num:45}

console.log(main)


::::::::::::


type Gen<T> = {
  name: string;
  data: T[];
};

const main: Gen<number> = {
  name: "Jugal",
  data: [10, 20, 30, 40]
};

console.log(main);


:::::::::::::::::::::::::::


type Gen<T extends string | number> = {
  name: string;
  value: T;
};

const user1: Gen<number> = {
  name: "Jugal",
  value: 45
};

const user2: Gen<string> = {
  name: "Karan",
  value: "Developer"
};

// Error: boolean is not allowed
// const user3: Gen<boolean> = {
//   name: "Anku",
//   value: true
// };

console.log(user1, user2);