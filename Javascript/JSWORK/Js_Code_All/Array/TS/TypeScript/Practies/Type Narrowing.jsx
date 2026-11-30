16. What is Type Narrowing?
Type narrowing means checking a variable's type before using it.
function showData(data: string | number) {
    if (typeof data === "string") {
        console.log(data.toUpperCase());
    } else {
        console.log(data.toFixed(2));
    }
}