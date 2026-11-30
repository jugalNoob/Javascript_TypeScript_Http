Generic Interface

Without Generics

interface User {
    data: string;
}

Only string works.

With Generics

interface ApiResponse<T> {
    success: boolean;
    data: T;
}

Use it

const user: ApiResponse<string> = {
    success: true,
    data: "Jugal"
};

const age: ApiResponse<number> = {
    success: true,
    data: 22
};