6. Generics

Reusable types.

Without Generic

function identity(value:any){

    return value;
}

With Generic

function identity<T>(value:T):T{

    return value;
}

Usage

identity<string>("Hello");

identity<number>(100);

Generic Array

function getFirst<T>(arr:T[]):T{

    return arr[0];
}