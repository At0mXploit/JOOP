// ============================================================================
// STATIC PROPERTIES AND METHODS IN OBJECT-ORIENTED PROGRAMMING (OOP)
// ============================================================================
//
// Static members belong to the class itself, not to individual instances.
// They are useful for shared data (static properties) or utility functions (repeating functions)
// (static methods) that don't depend on object-specific state.
// ============================================================================

class BankAccount {
    // ================================
    // Static Property
    // ================================
    static bankName = "Global Bank";  // Shared by all accounts

    // ================================
    // Instance Properties (Fields)
    // ================================
    customerName;     // Public property — can be accessed outside the class
    accountNumber;    // Public property — accessible outside
    #balance = 0;     // Private property — accessible only inside the class

    // ================================
    // Constructor
    // ================================
    constructor(customerName, balance) {
        this.customerName = customerName;
        this.accountNumber = Date.now(); // Unique account number
        this.#balance = balance;         // Initialize private balance field
    }

    // ================================
    // Instance Methods
    // ================================
    deposit(amount) {
        this.#balance += amount;
        BankAccount.logTransaction(this.customerName, "deposit", amount); // Call static method
    }

    withdraw(amount) {
        this.#balance -= amount;
        BankAccount.logTransaction(this.customerName, "withdraw", amount); // Call static method
    }

    setBalance(amount) {
        if (amount < 0) {
            console.log("Balance cannot be negative");
            return;
        }
        this.#balance = amount;
    }

    getBalance() {
        return this.#balance;
    }

    // ================================
    // Static Method
    // ================================
    static logTransaction(customerName, type, amount) {
        console.log(`[${BankAccount.bankName}] ${customerName} made a ${type} of ${amount}`);
    }
}

// ============================================================================
// CHILD CLASS: CurrentAccount
// ============================================================================

class CurrentAccount extends BankAccount {
    transactionLimit = 50000;

    constructor(customerName, balance = 0) {
        super(customerName, balance);
    }

    takeBusinessLoan(amount) {
        console.log(`${this.customerName} is taking a business loan of ${amount}`);
        BankAccount.logTransaction(this.customerName, "business loan", amount); // Static method
    }
}

// ============================================================================
// TESTING STATIC PROPERTIES AND METHODS
// ============================================================================

console.log(BankAccount.bankName); // Access static property without creating an instance

const atomAccount = new CurrentAccount("Atom", 2000);
const lunaAccount = new CurrentAccount("Luna", 5000);

// Instance methods still modify private balance
atomAccount.deposit(500);
lunaAccount.withdraw(1000);

// Using setter and getter
atomAccount.setBalance(7000);
console.log(atomAccount.getBalance());

// Access static method directly from the class
BankAccount.logTransaction("System", "interest", 100);

// Display full objects
console.log(atomAccount);
console.log(lunaAccount);
