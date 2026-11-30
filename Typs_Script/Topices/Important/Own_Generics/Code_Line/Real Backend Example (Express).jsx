Real Backend Example (Express)


Imagine a standard API response.


interface ApiResponse<T> {
    success: boolean;
    data: T;
}


User response



const response: ApiResponse<{ name: string; age: number }> = {
    success: true,
    data: {
        name: "Jugal",
        age: 22
    }
};

Product response

const product: ApiResponse<{ title: string; price: number }> = {
    success: true,
    data: {
        title: "Laptop",
        price: 50000
    }
};

The same interface works with different data types.

Real MongoDB Example
function createResponse<T>(data: T) {
    return {
        success: true,
        data,
    };
}

Use

const user = createResponse({
    name: "Jugal",
    age: 22,
});

const product = createResponse({
    title: "Phone",
    price: 30000,
});

TypeScript knows the shape of data in each case.

Why use Generics?
Write one function instead of many.
Reuse code for different types.
Keep full type safety.
Avoid using any.
Improve autocomplete and catch type errors.
Interview definition

Generics are a TypeScript feature that allows you to write reusable, type-safe code by using type parameters (such as T) instead of fixed types. The actual type is provided when the function, class, interface, or type alias is used.