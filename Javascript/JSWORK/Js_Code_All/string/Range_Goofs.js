// let na = new Date();
// let op=na.toTimeString().split(' ')[0])

let now = new Date();
let hour = now.getHours();
console.log(hour)

if (hour >= 0 && hour < 12) {
    console.log("Good Morning");
} else if (hour >= 12 && hour < 17) {
    console.log("Good Afternoon");
} else if (hour >= 17 && hour < 21) {
    console.log("Good Evening");
} else {
    console.log("Good Night");
}
