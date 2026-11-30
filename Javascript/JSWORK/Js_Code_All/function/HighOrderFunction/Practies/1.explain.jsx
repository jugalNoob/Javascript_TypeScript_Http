Side by Side Comparison

❌ Single function — no memory

jsfunction greet(name) {

  console.log("Hello " + name)

}

greet("Jugal")  // Hello Jugal

greet("Jugal")  // Hello Jugal — you must pass name EVERY time



✅ Function returning function — has memory


jsfunction greet(name) {

  return function() {

    console.log("Hello " + name)  // name is remembered!


  }
}

const greetJugal = greet("Jugal")  // name is locked in 


greetJugal()  // Hello Jugal
greetJugal()  // Hello Jugal — no need to pass name again!


greetJugal now remembers "Jugal" forever.
 This is called a closure.