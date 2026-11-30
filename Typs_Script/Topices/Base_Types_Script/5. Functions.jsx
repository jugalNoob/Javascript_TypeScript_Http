5. Functions

Parameter types

function add(a:number,b:number){

    return a+b;
}

Return type

function add(a:number,b:number):number{

    return a+b;
}

Optional parameter

function greet(name:string,last?:string){

    console.log(name,last);
}

Default parameter

function greet(name:string="Guest"){

    console.log(name);
}

Rest parameter

function sum(...numbers:number[]){

    return numbers.reduce((a,b)=>a+b,0);
}

Function type

let multiply:(a:number,b:number)=>number;

multiply=(a,b)=>a*b;