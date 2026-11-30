function wrap(result){

  return function(){
console.log('hi')
    return result
  }
}
Easy Interview Explanation

Think of it like this:

function factory() {
  return function() {
    console.log('I was created by factory');
  };
}

factory() doesn't return a number or string.

It returns a new function.

That's why it's called a Higher-Order Function.
console.log(wrap()())