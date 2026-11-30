✅ FIX #1 — Increment i inside the loop (still wrong output)
let i = 0;

while (i < 5) {
  setTimeout(() => {
    console.log(i);
  }, 1000);

  i++;
}

Output after 1 second:
5
5
5
5
5


❓ Why?

let i is shared

Callback runs after loop finishes

i === 5 at execution time

✅ FIX #2 — Capture value using a block variable (CORRECT)
let i = 0;

while (i < 5) {
  let x = i; // capture value
  setTimeout(() => {
    console.log(x);
  }, 1000);
  i++;
}

✅ Output
0
1
2
3
4

✅ FIX #3 — Use setInterval (BEST PRACTICE)
let i = 0;

const id = setInterval(() => {
  console.log(i);
  i++;
  if (i === 5) clearInterval(id);
}, 1000);


✔ Clean
✔ Non-blocking
✔ Interview-ready

🧠 Interview GOLD Rule

❝ Never use while or for to control async timing ❞




// let data=['jugal' , 'karan' , 'shrama' , 'muksa']
// let i=0
// while(i<data.length){
//     console.log(data[i])
//  i++
// }


// let datas=['jugal' , 'karan' , 'shrama' , 'muksa']

// for(let i=0; i<data.length; i++){
//     console.log(datas[i])
// }



