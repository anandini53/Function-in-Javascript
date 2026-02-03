/** . Write a JavaScript function called factorial that calculates the factorial of a non-negative integer using recursion. Test the function with different inputs. */

function factorial(num) {
    if ( num <= 0){
        return "Invalid input";
    }
    if( num == 1) {
        return 1;
    }
    return num * factorial(num - 1);
}

console.log(factorial(4));
console.log(factorial(6));
console.log(factorial(8));
console.log(factorial(-3));
