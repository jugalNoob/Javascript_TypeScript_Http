const one=()=>console.log('jugal')

one()



function test() {
    return () => {
        console.log("Hello");
    }
}

test()



const test = () => () => {
    console.log("Hello");
}

test()
console.log('jugal')


const test = () => () => console.log("Hello");

test()(); // prints "Hello"
