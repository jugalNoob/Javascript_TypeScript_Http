setTimeout
   └── setTimeout
          └── setTimeout
                 └── setTimeout
👉 looks like a pyramid 🔺

🧠 Interview explanation
👉 “Callback hell occurs when multiple nested callbacks are used for sequential asynchronous operations, making code hard to read and maintain.”

🚀 How to FIX it (VERY IMPORTANT)
We convert it into:

✅ 1. Promises
function step1(){
    return new Promise(res => {
        setTimeout(() => {
            console.log('jugal')
            res()
        }, 800)
    })
}

function step2(){
    return new Promise(res => {
        setTimeout(() => {
            console.log('karna')
            res()
        }, 500)
    })
}

function step3(){
    return new Promise(res => {
        setTimeout(() => {
            console.log('anku')
            res()
        }, 100)
    })
}

step1()
.then(step2)
.then(step3);
✅ 2. Async/Await (BEST)
function delay(ms, name){
    return new Promise(res => {
        setTimeout(() => {
            console.log(name)
            res()
        }, ms)
    })
}

async function run(){
    await delay(800, 'jugal');
    await delay(500, 'karna');
    await delay(100, 'anku');
}

run();
