  type User={  readonly name:string ,age:number}

  type Updates=Readonly<User>

  const obj:Updates={name:'jugal' , age:45 }

  // obj.name='jugal sharma'

  console.log(obj)

  ,...LLLLLLLLLLLLLLLLLLLLLLLLLLLLL


4. Readonly Property
let user: {
  readonly id: number;
  name: string;
} = {
  id: 1,
  name: "Jugal"
};

user.name = "Karan"; // ✅

user.id = 2; // ❌ Error




Easier approach: Readonly + Pick

Let's break this down.

Pick<User, 'name'>

Takes only name:

type NameOnly = Pick<User, 'name'>;

Result:

{
  name: string;
}

Then:

Readonly<Pick<User, 'name'>>

makes name readonly:

{
  readonly name: string;
}

And:

Omit<User, 'name'>

removes name:

{
  age: number;
}

Combine them:

type Updates =
  Omit<User, 'name'> &
  Readonly<Pick<User, 'name'>>;

Result:

{
  readonly name: string;
  age: number;
}
Important distinction

If you want all properties readonly:

type Updates = Readonly<User>;

If you want only selected properties readonly:

type Updates = Omit<User, 'name'> & Readonly<Pick<User, 'name'>>;

This is a good example of combining TypeScript utility types: Readonly, Pick, and Omit.