7. keyof

Gets all property names of an object type.

interface User{

    name:string;

    age:number;
}
type Keys=keyof User;

Output

"name"|"age"