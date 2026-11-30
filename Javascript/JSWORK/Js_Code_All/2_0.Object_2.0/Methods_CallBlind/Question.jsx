call vs apply vs bind
test.call(data, a, b);

Arguments passed one by one.

test.apply(data, [a, b]);

Arguments passed as an array.

let newFn = test.bind(data);
newFn();

Returns a new function with this permanently set to data.

For your code:

test.call(data, obj, ob)
this = data
obj and ob are unused
Result = 45 because data.age is 45.