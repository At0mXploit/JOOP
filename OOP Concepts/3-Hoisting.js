// Definition:
// Hoisting is a JavaScript behavior where variable and function declarations 
// are moved to the top of their containing scope during compilation, 
// so you can use them before they appear in the code. 
// Note: Only declarations are hoisted, initializations are not.

// -------------------------------
// Example 1: Variable hoisting with var
// -------------------------------
console.log(a); // undefined → declaration is hoisted
var a = 10;
console.log(a); // 10 → value assigned after declaration

// -------------------------------
// Example 2: Function hoisting
// -------------------------------
sayHello(); // Works! → function declaration is fully hoisted

function sayHello() {
    console.log("Hello!");
}