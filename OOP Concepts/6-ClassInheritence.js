// ================================
// PARENT CLASS: BankAccount
// ================================
class BankAccount {
    // Instance properties with default values
    customerName;
    accountNumber;
    balance = 0;

    // ================================
    // Constructor
    // ================================
    // This is a class constructor, used to initialize new objects
    // It replaces constructor functions in ES6+ syntax
    constructor(customerName, balance) {
        this.customerName = customerName;
        this.accountNumber = Date.now(); // Generate unique account number
        this.balance = balance;          // Set initial balance
    }

    // ================================
    // Instance Methods
    // ================================
    // Methods defined here are automatically added to BankAccount.prototype
    deposit(amount) {
        this.balance += amount; // Increase balance
    }

    withdraw(amount) {
        this.balance -= amount; // Decrease balance
    }
}


// ================================
// CHILD CLASS: currentAccount
// ================================

// This class inherits from BankAccount
// "extends BankAccount" sets up the prototype chain so currentAccount instances
// can use all methods from BankAccount automatically (prototypal inheritance)
class currentAccount extends BankAccount {
    // Child-specific property
    transactionLimit = 50000;

    // ================================
    // Constructor
    // ================================
    constructor(customerName, balance = 0) {
        // "super" calls the parent constructor to initialize inherited properties
        super(customerName, balance); // Pass parameters to BankAccount constructor
    }

    // ================================
    // Child-specific method
    // ================================
    takeBusinessLoan(amount) {
        // This method exists only on currentAccount, not BankAccount
        console.log(`Taking business loan: ${amount}`);
    }
}


// ================================
// TESTING
// ================================
const myAccount = new currentAccount("Alice", 1000);

myAccount.deposit(500);              // inherited method from BankAccount
myAccount.withdraw(200);             // inherited method from BankAccount
myAccount.takeBusinessLoan(10000);   // method from currentAccount

console.log(myAccount);
