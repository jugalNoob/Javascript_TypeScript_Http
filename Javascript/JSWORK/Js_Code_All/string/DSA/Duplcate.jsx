Method 1: Using Set (Easy)
let data = "levell";

let result = [...new Set(data)].join("");

console.log(result);

Output

lev

Time Complexity: O(n)

Method 2: DSA Logic (Without Set)


let data = "levell";

let result = "";

for (let i = 0; i < data.length; i++) {

    if (!result.includes(data[i])) {
        result += data[i];
    }

}

console.log(result);

Output

lev
Method 3: Using an Object (Best DSA Frequency Approach)


let data = "levell";

let obj = {};
let result = "";

for (let ch of data) {

    if (!obj[ch]) {
        obj[ch] = true;
        result += ch;
    }

}

console.log(result);

Output

lev
Step-by-Step
String = "levell"

Character    Seen?     Result
--------------------------------
l            No        l
e            No        le
v            No        lev
e            Yes       lev
l            Yes       lev
l            Yes       lev