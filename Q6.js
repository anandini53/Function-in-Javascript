/** Write a JavaScript function called curry that takes a function as an argument and returns a curried 
version of that function. The curried function should accept arguments one at a time and return a new 
function until all arguments are provided. Then, it should execute the original function with all arguments. 
Test the curry function with a function that adds two numbers. */

function curry(fn) {
  return function (a) {
    return function (b) {
      return fn(a, b);
    };
  };
}

function add(a, b) {
  return a + b;
}

const curriedAdd = curry(add);

console.log(curriedAdd(2)(3));
