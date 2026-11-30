Multiple Generics

You can use more than one type.

function pair<T, U>(first: T, second: U) {
  return {
    first,
    second,
  };
}

console.log(pair("Jugal", 22));

console.log(pair(true, 99));

Output

{
 first: "Jugal",
 second: 22
}

{
 first: true,
 second: 99
}