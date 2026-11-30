setTimeout(() => {
    console.log("callback");
}, 2000);

console.log("first");


setTimeout(fn , 1000)
() => {
    console.log("callback");
}

setTimeout
   │
   ├── callback → () => console.log("jugal")
   │
   └── delay → 10

setTimeout receives the callback and calls it later.


setTimeout
   ↓
wait about 10ms
   ↓
run callback
   ↓
console.log('jugal')



setTimeout → receiving function/API
fn         → callback function
1000       → delay