Generic Type Alias
type Box<T> = {
    value: T;
};

Use

const a: Box<number> = {
    value: 100
};

const b: Box<string> = {
    value: "Hello"
};