let data='jugal'

if(data.toUpperCase()===data){
    console.log(true)
}else{
    console.log(false)
}


////////////////////

This is useful for:

Testing APIs
Generating dummy users
Load testing
Creating unique email IDs in scripts


console.log(`xxnx${Math.random().toString().slice(2,16).padEnd(18,'.com')}`)


For unique IDs, many developers use:

crypto.randomUUID()

Example:

console.log(
  `${crypto.randomUUID()}@gmail.com`
);

Output:

550e8400-e29b-41d4-a716-446655440000@gmail.coms
#




17. Palindrome
let str = "madam";

console.log(
  str === str.split("").reverse().join("")
);

Output:

true
18. Count Characters
let str = "jugal";

let count = {};

for (let ch of str) {
  count[ch] = (count[ch] || 0) + 1;
}

console.log(count);

Output:

{
  j: 1,
  u: 1,
  g: 1,
  a: 1,
  l: 1
}