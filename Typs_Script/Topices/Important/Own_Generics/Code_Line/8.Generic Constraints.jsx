Generic Constraints

Sometimes you don't want every type.

Suppose the object must have a name.

function printName<T extends { name: string }>(obj: T) {
    console.log(obj.name);
}

Works

printName({
    name: "Jugal",
    age: 22
});

Error

printName({
    age: 22
});

Because name is missing.