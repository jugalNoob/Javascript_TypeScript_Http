14. Advanced Generics

Generic Interface

interface ApiResponse<T>{

    success:boolean;

    data:T;
}

Usage

const response:ApiResponse<string>={

success:true,

data:"Hello"
};

Generic Constraints

function getLength<T extends {length:number}>(value:T){

    return value.length;
}

Works

getLength("Hello");

getLength([1,2,3]);

Doesn't work

getLength(10);