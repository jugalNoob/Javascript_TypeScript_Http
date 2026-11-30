                 function
                    ↓
              test(main)
              /        \
             /          \
        receives       returns
        function       function
           ↓              ↓
          main           fir
                           ↓
                         fir(5)
                           ↓
                         main(5)
                         

✅ Fixed Memoization Function
function memoize(fn) {
    let cache = {}; // closure remembers this

    return function(x) {  // for single argument
        if (x in cache) {
            console.log("From cache:", x);
            return cache[x];
        }

        let result = fn(x);
        cache[x] = result;
        return result;
    };
}

🧪 Example with Loop Function

Let’s memoize your loop function:

function loopCache(n) {
    for (let i = 0; i < n; i++) {
        console.log(i);
    }
    return n; // return something to cache
}

// Memoize it
const memoizedLoop = memoize(loopCache);

// Test
memoizedLoop(5); // runs and prints 0..4
memoizedLoop(5); // returns cached value, does NOT print again
memoizedLoop(3); // runs and prints 0..2
memoizedLoop(3); // cached

🔑 Key Points

Closure: cache stays alive inside memoize function.

Cache by argument: x in cache checks if we already computed fn(x).

Return cached result: Avoid running the function again.

Works well for pure functions (no side effects).





function wrapMulti(fn){
    let cache = {};
    return function(...args){
        let key = JSON.stringify(args);
        if(key in cache){
            console.log('cache hit');
            return cache[key];
        }
        let result = fn(...args);
        cache[key] = result;
        return result;
    }
}



function loopCache(n) {
    for (let i = 0; i < n; i++) {
        console.log(i);
    }
    return n; // return something to cache
}


let test= wrapMulti(loopCache )

test(5)

test(5)