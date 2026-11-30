let arr1 = ['jugal', 'anku', 'nanu'];
let arr2 = ['xxx', 'watch'];

if (arr1.length > arr2.length) {
    arr2.push('dataadd'); // arr2 is smaller
} else {
    arr1.push('dataadd'); // arr1 is smaller or equal
}

console.log(arr1);
console.log(arr2);