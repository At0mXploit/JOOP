// ==============================
// Constructor Function Definition
// ==============================

// When you declare a function in JS (like below), JS automatically creates a hidden object
// and assigns it to BankAccount.prototype. That object will later act as a shared
// prototype for all instances created via `new BankAccount()`.

function BankAccount(customerName, balance = 0) {
    // "this" refers to the newly created empty object when function is invoked with `new`.

    // Assigning instance-specific properties directly to `this`
    this.customerName = customerName;  // Each instance gets its own copy
    this.accountNumber = Date.now();   // Unique value per instance
    this.balance = balance;            // Independent for each instance

    // ==============================
    // Defining Methods or Function Inside Constructor
    // ==============================

    // Each instance gets a new copy of these functions in memory.
    // That means if 1000 accounts are created, there will be 1000 duplicate function objects.
    // Function objects are allocated per instance — inefficient for shared behavior.

    this.deposit = function (amount) {
        this.balance += amount;
    };

    // Arrow function syntax binds `this` lexically (to the constructor’s scope),
    // which is fine here but cannot be used for prototype methods
    // because we want `this` to refer to the instance that calls the method.
    this.withdraw = (amount) => {
        this.balance -= amount;
    };
}

// ==============================
// Internal behavior of a constructor function
// ==============================

// When you run `new BankAccount('Atom')`, the JS engine does these steps internally:
//
// 1. Creates a new empty object: {}
// 2. Links that object’s internal [[Prototype]] to BankAccount.prototype
// 3. Calls BankAccount with "this" bound to that new object
// 4. Returns the object automatically (unless you explicitly return another object)


// ==============================
// Creating an instance
// ==============================

const atomAccount = new BankAccount('Atom');
// `atomAccount.__proto__` → points to `BankAccount.prototype` (the shared prototype object)


// ==============================
// Adding methods to the prototype
// ==============================

// `prototype` is a property of the constructor function itself (NOT of instances).
// It holds the shared object that all instances link to internally via their [[Prototype]].
//
// Adding methods here means all existing and future instances
// will have access to them through the prototype chain.
//
// Syntax: ConstructorFunction.prototype.methodName = function() { ... }

BankAccount.prototype.deposit = function (amount) {
    // Functions added to the prototype are shared — only ONE copy exists in memory.
    // When atomAccount.deposit() is called, JS looks up:
    // 1. atomAccount (own properties)
    // 2. atomAccount.__proto__ (which is BankAccount.prototype)
    // 3. Finds this function here and executes it with `this` = atomAccount
    this.balance += amount;
};

// Arrow functions should NOT be used on prototypes because:
// - Arrow functions don’t have their own `this`.
// - They capture `this` from the surrounding lexical scope.
// - When used in prototypes, `this` would NOT refer to the instance, but to the outer context.


// ==============================
// Method invocation
// ==============================

// When calling deposit(), the JS engine resolves the property in this order:
//
// 1. Check if `deposit` exists on `atomAccount` (own property) → not found
// 2. Go up to `atomAccount.__proto__` (which is `BankAccount.prototype`) → found there
// 3. Bind `this` to `atomAccount` and execute the function body.

atomAccount.deposit(100);


// ==============================
// Prototype inspection
// ==============================

// The prototype object is itself a normal object that holds shared members.
// Default content includes a `constructor` reference back to the function itself.
// When we add methods, they become properties of this prototype object.

console.log(BankAccount.prototype);

// Expected output in console:
// {
//   constructor: ƒ BankAccount(customerName, balance = 0),
//   deposit: ƒ (amount)
// }
//
// This confirms:
// - `deposit` now exists as a shared method
// - `constructor` still points back to the original function
//
// Any object created via `new BankAccount()` will delegate to this same prototype object.
