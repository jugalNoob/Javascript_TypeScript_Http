let nu: unknown = 45;

if (typeof nu === "number" && nu > 18) {
    console.log(nu);
} else {
    console.log(false);
}


:: 2 explain 

Why is unknown safer?

Imagine data coming from an API.

const response: unknown = JSON.parse(data);

Before using it, check what it is.

if (typeof response === "object" && response !== null) {
    console.log(response);
}


