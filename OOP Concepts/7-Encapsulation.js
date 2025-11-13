// ============================================================================
// ENCAPSULATION IN OBJECT-ORIENTED PROGRAMMING (OOP)
// ============================================================================
//
// Encapsulation = combining data (properties) and behavior (methods)
// into a single unit (class/object) and restricting direct access to
// the internal state to prevent accidental or unauthorized modification.
//
// In JavaScript (ES2020+), true encapsulation can be achieved using
// private class fields (prefixed with #). These cannot be accessed
// or modified outside the class body.
// ============================================================================

class BankAccount {
    // ================================
    // Data Members (Fields)
    // ================================
    customerName;     // Public property — can be accessed outside the class
    accountNumber;    // Public property — accessible outside
    #balance = 0;     // Private property — accessible only inside the class

    // ================================
    // Constructor
    // ================================
    // Used to initialize a new instance (object) of the class.
    // 'customerName' and 'balance' are passed as arguments.
    constructor(customerName, balance) {
        this.customerName = customerName;
        this.accountNumber = Date.now(); // Unique account number
        this.#balance = balance;         // Initialize private balance field
    }

    // ================================
    // Public Methods
    // ================================
    // These methods define controlled ways to modify or access private data.

    deposit(amount) {
        // Add to balance using controlled access
        this.#balance += amount;
    }

    withdraw(amount) {
        // Subtract from balance using controlled access
        this.#balance -= amount;
    }

    // ================================
    // Setter Method
    // ================================
    // Allows controlled modification of private data
    // (you could add validation logic here).
    setBalance(amount) {
        if (amount < 0) {
            console.log("Balance cannot be negative");
            return;
        }
        this.#balance = amount;
    }

    // ================================
    // Getter Method
    // ================================
    // Allows controlled read access to private data
    getBalance() {
        return this.#balance;
    }
}

// ============================================================================
// CHILD CLASS: currentAccount
// ============================================================================
//
// This class inherits from BankAccount using 'extends'.
// It has its own property (transactionLimit) and method (takeBusinessLoan).
// It still gets encapsulation benefits from the parent class — the private
// field #balance remains private even in the subclass.
//
class currentAccount extends BankAccount {
    transactionLimit = 50000;

    constructor(customerName, balance = 0) {
        // 'super' calls the parent class constructor.
        super(customerName, balance);
    }

    takeBusinessLoan(amount) {
        console.log(`Taking business loan: ${amount}`);
    }
}

// ============================================================================
// TESTING ENCAPSULATION
// ============================================================================

const atomAccount = new currentAccount('Atom', 2000);

//  Direct access to private field is not allowed
// atomAccount.#balance = 5000; // SyntaxError: Private field '#balance' must be declared in an enclosing class

// Correct: use public methods (controlled access)
atomAccount.deposit(500);
atomAccount.withdraw(300);

// Using setter and getter
atomAccount.setBalance(7000);           // Sets new balance safely
console.log(atomAccount.getBalance());  // Reads balance safely

// Display the full object
console.log(atomAccount);
