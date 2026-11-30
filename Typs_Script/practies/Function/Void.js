function test():void{

    console.log('jug')
}

console.log(test())



Another void example


function showMessage(): void {
    console.log("Welcome");
}

This is valid because there is no return statement.

What happens if you return a value?


function test(): void {
    return 10;
}

❌ Error:

Type 'number' is not assignable to type 'void'.

A void function cannot return a value.

return; is allowed
function test(): void {
    if (true) {
        return;
    }

    console.log("Hello");
}

This is valid because return; returns nothing.