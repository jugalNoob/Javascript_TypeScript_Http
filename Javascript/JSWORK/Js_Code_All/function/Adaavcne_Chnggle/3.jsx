function test(){
    console.log('jugal')
}

testing=test
testing()

:::::::::::::::::::::::::::::::: 


function test(a,b,c){

}

console.log(test.length) // 3 
console.log(test.name.length) // 4 
console.log(test.name)

test.length
     ↓
Number of parameters

test.name
     ↓
Function name

test.name.length
     ↓
Length of function name



Function Name  = "test"
                  ↑
              4 letters

Parameters     = a,b,c
                  ↑
              3 parameters



              :::::::::::::::::::::::::::::::______________________

What is arguments?

arguments is a special array-like object 
available inside normal functions.

Easy memory:

Function Definition → Parameters

Function Call → Arguments


              function test(a, b) {
console.log(arguments)
  console.log(arguments[0],arguments[1]);
}

test(10, 20);


:::------::::

function test1(a,b){
     console.log(arguments.length)
}

test1(10 , 20 , 30 , 40)

Why?

Because arguments stores all passed values, even if there are fewer parameters.

arguments = {
  0: 10,
  1: 20,
  2: 30,
  3: 40,
  length: 4
}



Important Interview Point

Arrow functions do not have their own arguments.

const test = () => {
  console.log(arguments);
};

test(10, 20);

Output:

ReferenceError

Use rest parameters instead: