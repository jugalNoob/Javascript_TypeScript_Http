


// How it works step-by-step

// Assume delay = 2000ms (2 seconds):

// Call 1 → schedules message("Hello 1") to run in 2s

// Call 2 within 1s → cancels previous timer and schedules message("Hello 2") in 2s

// Call 3 within 1.5s → cancels previous timer and schedules message("Hello 3") in 2s

// ✅ Result: Only the last call executes after 2 seconds of inactivity.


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



// function calculateDecorrelatedJitter(
//   baseDelay,
//   previousDelay,
//   maxDelay
// ) {
//   const min = baseDelay;
//   const max = previousDelay * 3;

//   const randomDelay =
//     Math.random() * (max - min) + min;

//   return Math.min(randomDelay, maxDelay);
// }


// function retryWithDecorrelatedJitter(
//   fn,
//   retries = 5,
//   baseDelay = 500,
//   maxDelay = 10000
// ) {
//   return async function (...args) {
//     let delay = baseDelay;

//     for (let attempt = 0; attempt < retries; attempt++) {
//       try {
//         console.log(`Attempt ${attempt + 1}`);
//         return await fn(...args);
//       } catch (error) {
//         if (attempt === retries - 1) {
//           throw error;
//         }

//         delay = calculateDecorrelatedJitter(
//           baseDelay,
//           delay,
//           maxDelay
//         );

//         console.log(`Retrying in ${Math.round(delay)} ms`);

//         await new Promise((res) =>
//           setTimeout(res, delay)
//         );
//       }
//     }
//   };
// }


// function test1(){
// if(18===18) throw new 'equal not'
// }

// let coin=retryWithDecorrelatedJitter(test1)
// coin()




// // Example async function
// async function unstableTask() {
//     if (Math.random() < 0.7) throw new Error("Random failure");
//     return "Success!";
// }

// // Wrap with retries
// const wrappedTask = wrap(unstableTask, { retries: 5, baseDelay: 300 });

// (async () => {
//     try {
//         const result = await wrappedTask();
//         console.log("Result:", result);
//     } catch (err) {
//         console.log("All retries failed:", err.message);
//     }
// })();







// function wrap(fn, retries = 3, delay = 1000, timeout = 3000) {
//   return async function (...args) {
//     for (let i = 1; i <= retries; i++) {
//       console.log(`Attempt ${i}`);

//       try {
//         const result = await Promise.race([
//           fn(...args),
//           new Promise((_, reject) =>
//             setTimeout(() => reject(new Error("Timeout exceeded")), timeout)
//           )
//         ]);

//         console.log("Success:", result);
//         return result; // stop retrying if success
//       } catch (error) {
//         console.error("Error:", error.message);

//         if (i === retries) {
//           throw error; // fail after last attempt
//         }

//         // wait before retry
//         await new Promise(res => setTimeout(res, delay));
//       }
//     }
//   };
// }

// async function checkValid() {
//   if (18 === 18) {
//     throw new Error("Not equal");
//   }
//   return "Valid!";
// }


// const valid = wrap(checkValid, 3, 1000, 2000);

// valid().catch(err => {
//   console.log("Final Failure:", err.message);
// });



// function wrapping(fn, retries = 3) {
//   return function (...args) {
//     for (let i = 1; i <= retries; i++) {
//       try {
//         console.log(`Attempt ${i}`);
//         return fn(...args);   // success → exit
//       } catch (error) {
//         console.error(error.message);

//         if (i === retries) {
//           throw error; // fail after last attempt
//         }
//       }
//     }
//   };
// }



// checkout()

// function retry(fn, retries = 3) {
//   return function (...args) {
//     for (let i = 1; i <= retries; i++) {
//       try {
//         console.log(`Attempt ${i}`);
//         return fn(...args);
//       } catch (error) {
//         console.error(error.message);

//         if (i === retries) {
//           throw error; // fail after last attempt
//         }
//       }
//     }
//   };
// }

// const checkError = () => {
//   if (true) {
//     throw new Error("not equal");
//   }
// };


// const check = retry(checkError, 3);

// check();



// If you want next:

// 🔁 Retry with exponential backoff

// 🧠 Retry + circuit breaker

// 🚀 Retry + timeout

// ❓ Retry interview questions


