// ================================
// DRY = DON'T REPEAT YOURSELF
// Inheritance helps in that
// ================================

// Inheritance is a mechanism in object-oriented programming where an object (or class) can acquire properties and methods from another object (or class).

// The object that inherits is called the child or subclass.
// The object being inherited from is called the parent or superclass.
// In JavaScript, inheritance is implemented via prototypes.


// ================================
// PARENT CONSTRUCTOR FUNCTION
// ================================
function BankAccount(customerName, balance = 0) {
    this.customerName = customerName;
    this.accountNumber = Date.now();
    this.balance = balance;
}

// Adding methods to BankAccount prototype so that all instances share them
BankAccount.prototype.deposit = function (amount) {
    this.balance += amount;
};

BankAccount.prototype.withdraw = function (amount) {
    this.balance -= amount; // fixed from '-+' typo
};


// ================================
// CHILD CONSTRUCTOR FUNCTION: CurrentAccount
// ================================

// Constructor function for CurrentAccount
function CurrentAccount(customerName, balance = 0) {
    // Adding inheritance via constructor linking
    // It only adds properties, not methods
    BankAccount.call(this, customerName, balance);
    this.transactionLimit = 50000;
}

// Prototypal inheritance
// Link prototype to chain: creates a new empty object whose internal prototype ([[Prototype]]) points to BankAccount.prototype
CurrentAccount.prototype = Object.create(BankAccount.prototype);

// Reset the constructor reference (optional but recommended)
CurrentAccount.prototype.constructor = CurrentAccount;

// Adding child-specific method
CurrentAccount.prototype.takeBusinessLoan = function (amount) {
    console.log('Taking business loan: ' + amount);
};


// ================================
// CHILD CONSTRUCTOR FUNCTION: SavingAccount
// ================================

function SavingAccount(customerName, balance = 0) {
    // Adding inheritance via constructor linking
    // It only adds properties, not methods
    BankAccount.call(this, customerName, balance);
    this.transactionLimit = 10000;
}

// Prototypal inheritance
// Link prototype to chain: creates a new empty object whose internal prototype ([[Prototype]]) points to BankAccount.prototype
SavingAccount.prototype = Object.create(BankAccount.prototype);

// Reset the constructor reference
SavingAccount.prototype.constructor = SavingAccount;

// Adding child-specific method
SavingAccount.prototype.PersonalLoan = function (amount) {
    console.log('Taking personal loan: ' + amount);
};


// ================================
// TESTING THE ACCOUNTS
// ================================

// Create an instance of SavingAccount
const atomAccount = new SavingAccount('Atom', 500);

// Access inherited methods from BankAccount
atomAccount.deposit(500);
atomAccount.deposit(100);

// Access child-specific method
atomAccount.PersonalLoan(2000);

// Check final state of account
console.log(atomAccount);
