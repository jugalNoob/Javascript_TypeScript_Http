function throttle(fn, delay) {
    let lastRun = 0;
    return function (...args) {
        const now = Date.now();
        if (now - lastRun >= delay) {
            lastRun = now;
            fn(...args);
        } else {
            console.log("⏳ skipped"); // show skipped calls
        }
    }
}

// Example function
function message(i) {
    console.log(`✅ Executed call ${i} at ${new Date().toLocaleTimeString()}`);
}

// Wrap message with throttle (max once per 2 seconds)
const throttledMessage = throttle(message, 2000);

// Simulate multiple calls every 500ms
let counter = 1;
const interval = setInterval(() => {
    throttledMessage(counter);
    counter++;
    if (counter > 10) clearInterval(interval);
}, 500);



// function Throlling(fn , deaply){
//   let lastnow=0
//   return function (...args){
//     let newdata=Date.now()
//     console.log(newdata - lastnow >= deaply)
//     if(newdata-lastnow >= deaply){ 
//       lastnow=newdata
//       return fn(...args)
//     }
//   }
// }


// function message(){
//   console.log('jugal sharma')
// }

// let test1 = Throlling(message, 3000); // throttle to max once every 3s

// test1(); // prints: jugal sharma

// test1(); // ignored if called immediately
// setTimeout(()=>{
// test1(); // ignored if called immediately
// }, 2000)


// setTimeout(()=>{
// test1(); // ignored if called immediately
// }, 4000)
