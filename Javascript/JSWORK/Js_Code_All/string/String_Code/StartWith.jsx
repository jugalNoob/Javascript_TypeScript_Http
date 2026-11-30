let data='jugalsharm'
console.log(data.startsWith('juga'))
console.log(data.endsWith('arm'))
console.log(data.startsWith('arm , 5'))

//- -------------------------------------------->>

Second Parameter (Position)

You can start checking from a specific index.

let data = "jugalsharma";

console.log(data.startsWith("sha", 5));

Output:

true

Index positions:

j u g a l s h a r m a
0 1 2 3 4 5 6 7 8 9 10

At index 5, the substring is:

"sharma"

which starts with "sha".

Real-World Uses
Check URL
let url = "https://google.com";

console.log(url.startsWith("https"));

Output:

true
Check File Type
let file = "IMG_1234.jpg";

console.log(file.startsWith("IMG"));

Output:

true
Related Methods
let str = "jugalsharma";

console.log(str.startsWith("jug")); // true
console.log(str.endsWith("ma"));    // true
console.log(str.includes("sha"));   // true
startsWith() → checks beginning
endsWith() → checks ending
includes() → checks anywhere in the string