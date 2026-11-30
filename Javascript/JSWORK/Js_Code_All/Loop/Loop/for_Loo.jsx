for(let i=0; i<5; i++){
    console.log(i)
}
//let i=0 
console.log(0)


✅ If you WANT this code to work
Option 1: Declare i outside
let i = 0;

for (; i < 5; i++) {
  console.log(i);
}

i += 0;
console.log(i); // 5



🔑 FINAL INTERVIEW LINE (MEMORIZE THIS)

while and for both check the condition before each iteration,
but for(let i...) creates a block-scoped variable, while an externally declared let i or var i remains accessible after the loop.