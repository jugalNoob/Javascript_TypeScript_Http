Global Scope
│
├── io
│
└── test1()
     │
     ├── out
     │
     └── test2()
          │
          └── inner
          

let io='jugal'

// --->>    


function test1(){  //lixcal scop meaning where we accessible the var 

  let out='jugal'


  function test2(){

    let inner='inner'


    console.log(inner)


  }

  test2()
}

test1()


It can access:

✅ inner (its own scope)

✅ out (parent scope)

✅ io (global scope)

Because JavaScript searches upward:

test2() → test1() → Global





Can Parent Access Child Variables?

No.

function test1() {

  function test2() {
    let inner = 'inner';
  }

  test2();

  console.log(inner); // ❌ Error
}

test1();

Output:

ReferenceError: inner is not defined

Because scope only goes inside → outside, not outside → inside.