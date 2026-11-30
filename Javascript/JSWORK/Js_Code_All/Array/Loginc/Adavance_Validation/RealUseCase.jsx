function validateArray(arr) {
    return (
        Array.isArray(arr) &&
        arr.length > 0 &&
        arr.every(Number.isFinite)
    );
}

console.log(validateArray([10, 20, 30]));   // true
console.log(validateArray([]));             // false
console.log(validateArray([10, NaN]));      // false
console.log(validateArray("Hello"));        // false




Reusable Validatio

class ArrayValidator {
    static isArray(arr) {
        return Array.isArray(arr);
    }

    static notEmpty(arr) {
        return Array.isArray(arr) && arr.length > 0;
    }

    static allNumbers(arr) {
        return Array.isArray(arr) &&
               arr.every(Number.isFinite);
    }

    static allStrings(arr) {
        return Array.isArray(arr) &&
               arr.every(item => typeof item === "string");
    }

    static allObjects(arr) {
        return Array.isArray(arr) &&
               arr.every(item =>
                   typeof item === "object" &&
                   item !== null &&
                   !Array.isArray(item)
               );
    }
}

const arr = [10, 20, 30];

console.log(ArrayValidator.isArray(arr));     // true
console.log(ArrayValidator.notEmpty(arr));    // true
console.log(ArrayValidator.allNumbers(arr));  // true