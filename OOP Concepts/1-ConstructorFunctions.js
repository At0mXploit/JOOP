// Constructor function should start with always uppercase letter.
// A Constructor function is a regular function used to create and initialize objects.

// In OOP variables = properties
// Function = methods
// Instances = Objects

function BankAccount(customerName, balance = 0) {
    this.customerName = customerName; // properties
    this.accountNumber = Date.now();
    this.balance = balance;

    // methods

    this.deposit = function(amount) {
        this.balance += amount;
    };

    this.withdraw = (amount) => {
        this.balance -= amount;
    };
}

const accounts = [];

const accountForm = document.querySelector('#accountForm');
const customerName = document.querySelector('#customerName');
const balance = document.querySelector('#balance');

const depositForm = document.querySelector('#depositForm');
const accountNumber = document.querySelector('#accountNumber');
const amount = document.querySelector('#amount');

// Create account
accountForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const account = new BankAccount(customerName.value, +balance.value); // This is the obkect that has properties account.customerName, account.accountNumber, account.balance and methods account.deposit(), account.withdraw(), Internally, it also has a link to BankAccount.prototype (the prototype object), which can hold shared methods if you define them there.
    accounts.push(account);
    console.log('Account created:', account);
    console.log('All accounts:', accounts);
});

// Deposit money
depositForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const account = accounts.find(
        (account) => account.accountNumber === +accountNumber.value
    );

    if (!account) {
        console.log('Account not found');
        return;
    }

    account.deposit(+amount.value);
    console.log('Deposit successful:', account);
});





































