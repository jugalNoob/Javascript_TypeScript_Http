5. Custom Type Guards

Suppose

type Dog={

    bark:()=>void;
}

type Cat={

    meow:()=>void;
}

Function

function speak(animal:Dog|Cat){

}

Without type guard

animal.bark();

❌ Error

Create a type guard

function isDog(animal:Dog|Cat):animal is Dog{

    return "bark" in animal;
}

Usage

function speak(animal:Dog|Cat){

    if(isDog(animal)){

        animal.bark();

    }else{

        animal.meow();
    }
}

Another example

function isString(value:unknown):value is string{

    return typeof value==="string";
}

Usage

let value:unknown="Hello";

if(isString(value)){

    console.log(value.toUpperCase());
}