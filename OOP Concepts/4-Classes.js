// Converting that constructor function to class from ConstructorFunction.js
// A class in JavaScript is a syntactic construct that defines a blueprint for creating objects (instances). Under the hood, it is still prototype-based, but it gives a cleaner, more
// I mean i still think construction function and class are basically same in JS
// This class keyword was released in JS in its ES6 (ECMAScript) update (official name of JS) 

// Class 

class BankAccount {
    customerName;
    accountNumber;
    balance = 0;

    // Now this is constructor not constructor function this will be used to pass arguments.

    constructor(customerName, balance) {
        this.customerName = customerName;
        this.accountNumber = Datenow();
        this.balance = balance;
    }

    deposit(amount) {
        this.balance += amount;
    }

    withdraw(amount) {
        this.balance -= amount;
    }
}

// Making object out of class

const atomAccount = new BankAccount("Atom", 1000);
atomAccount.deposit(4000);
console.log(atomAccount);

// Hoisting won't work with classes