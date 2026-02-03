/**  Write a JavaScript function called calculateTax that takes an income as an argument and returns the 
amount of tax to be paid. Use a closure to handle different tax rates based on income ranges. Test the 
function with various incomes. */

function calculateTaxx()
{ 
    let taxRate = 0;
    return function(income){
    if ( income <= 400000){
        taxRate = 0;                   
    } else if ( income <= 800000) {  
        taxRate = 0.05;  
    } else if ( income <= 1200000) {
        taxRate = 0.10;  
    } else if ( income <= 1600000) {
        taxRate = 0.15;  
    } else if ( income <= 2000000) {
        taxRate = 0.20;  
    } else if ( income <= 2500000) {
        taxRate = 0.25;  
    } else {
        taxRate = 0.30;  
    }
    return income * taxRate ;
    } 
}
const calculateTax = calculateTaxx();
console.log(calculateTax(500000));
console.log(calculateTax(2000000));
console.log(calculateTax(2100000));