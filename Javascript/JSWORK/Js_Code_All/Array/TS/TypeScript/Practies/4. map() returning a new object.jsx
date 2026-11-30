4. map() returning a new object
let result = users.map((user) => {
    return {
        userId: user.id,
        username: user.name
    };
});

TypeScript automatically infers:

{
    userId: number;
    username: string;
}[]

You don't necessarily have to write the type manually.

You can also explicitly define it:

type UserResponse = {
    userId: number;
    username: string;
};

let result: UserResponse[] = users.map((user) => {
    return {
        userId: user.id,
        username: user.name
    };
});

This is useful when creating API response objects.