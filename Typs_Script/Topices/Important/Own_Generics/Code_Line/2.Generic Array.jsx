Generic Array
function printArray<T>(arr: T[]): T[] {
  return arr;
}

console.log(printArray([1, 2, 3]));

console.log(printArray(["A", "B", "C"]));

Output

[1,2,3]

["A","B","C"]