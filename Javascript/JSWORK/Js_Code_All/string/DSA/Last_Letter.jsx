let str = "jugal";
let result = "";

for (let i = 0; i < str.length; i++) {

    if (i === str.length - 1) {
        result += str[i].toUpperCase();
    } else {
        result += str[i].toLowerCase();
    }

}

console.log(result);