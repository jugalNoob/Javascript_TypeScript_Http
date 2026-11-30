3. Omit

Omit means

Remove these properties.

Suppose

type User = {

    name: string;

    age: number;

    password: string;
}

Don't send password.

type PublicUser = Omit<User, "password">;

Result

{
    name: string;

    age: number;
}

Password disappears.

Another example

type Data = Omit<User, "age">;

Result

{
    name: string;

    password: string;
}
Real Example

Database

id
name
email
password

API Response

{
"name":"Jugal",
"email":"abc@gmail.com"
}

No password.

Use

Omit<User, "password">