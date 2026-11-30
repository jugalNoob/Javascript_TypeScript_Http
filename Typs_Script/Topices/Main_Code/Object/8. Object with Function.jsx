8. Object with Function
let user: {
  name: string;
  greet: () => void;
} = {
  name: "Jugal",
  greet() {
    console.log("Hello");
  }
};

user.greet();

Output:

Hello