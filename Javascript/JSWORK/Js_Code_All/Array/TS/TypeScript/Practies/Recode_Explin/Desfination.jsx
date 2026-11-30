Easy difference
type A = {
    num: number;
    nu: number;
};

➡️ Fixed property names

type B = Record<string, number>;

➡️ Dynamic property names, but all values must be numbers