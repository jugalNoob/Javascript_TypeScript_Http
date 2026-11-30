12. What is Never?
never represents a value that never occurs.
function errorMessage(message: string): never {
    throw new Error(message);
}