const accounts = {
    "7049193487": { username: "Hezekiah", password: "2010", balance: 100000 },
    "9138419838": { username: "Peter", password: "2008", balance: 130000 },
    "8150429797": { username: "Mummy", password: "1980", balance: 230000 },
    "8150429792": { username: "Daddy", password: "1973", balance: 700000 },
    "8110811707": { username: "Elizabeth", password: "2004", balance: 200000 },
};

// Like Python's input().strip(). Pressing Cancel closes the app.
function input(message) {
    const text = prompt(message);
    if (text === null) throw new Error("exit");
    return text.trim();
}

// Returns a whole number above 0, or null if the text is not one
function toAmount(text) {
    return /^\d+$/.test(text) && Number(text) > 0 ? Number(text) : null;
}

function generateAccountNumber() {
    while (true) {
        const number = String(Math.floor(1000000000 + Math.random() * 9000000000));
        if (!Object.hasOwn(accounts, number)) return number;
    }
}

function login() {
    const username = localStorage.getItem("username")?.toLowerCase();
    const password = localStorage.getItem("password");

    for (const [accNumber, acc] of Object.entries(accounts)) {
        if (acc.username.toLowerCase() === username && acc.password === password) {
            dashboard(accNumber);
            return;
        }
    }
    // alert("Wrong username or password");
    window.open("index.html", "_self");
}

function dashboard(accNumber) {
    const account = accounts[accNumber];

    while (true) {
        const choice = input(
            "Type 1 to Check Account Balance,\nType 2 to Transfer Money,\nType 3 to Withdra Money,\nType 4 to Log out"
        );

        if (choice === "1") {
            alert(`${account.username}, your account balance is: ${account.balance}`);
        } else if (choice === "2") {
            transfer(account);
        } else if (choice === "3") {
            debit(account);
        } else if (choice === "4") {
            window.open("index.html", "_self");
            if (error.message !== "exit") throw error;
        } else {
            alert("Invalid input");
        }
    }
}

function transfer(account) {
    const amount = toAmount(input("Enter amount to transfer:"));
    if (amount === null) {
        alert("Enter a whole number above 0");
        return;
    }
    const recipientNumber = input("Enter recipient account number:");

    if (account.balance < amount) {
        alert("Insufficient funds");
    } else if (!Object.hasOwn(accounts, recipientNumber)) {
        alert("Account number does not exist");
    } else {
        alert(`You are about to transfer ${amount} to ${accounts[recipientNumber].username}`);
        const recipient = accounts[recipientNumber];
        account.balance -= amount;
        recipient.balance += amount;
        alert(`${amount} has successfully been transferred to ${recipient.username}\nYour account balance is: ${account.balance}`);
    }
}

function debit(account) {
    const amount = toAmount(input("How much money do you want to debit?:"));
    if (amount === null) {
        alert("Enter a whole number above 0");
    } else if (amount > account.balance) {
        alert("Your account balance is too low to complete this transaction");
    } else {
        account.balance -= amount;
        alert(`Debit successful\nYour account balance is: ${account.balance}`);
    }
}

function createAccount() {
    let name;
    while (true) {
        name = input("Enter your name:");
        const taken = Object.values(accounts).some(
            (acc) => acc.username.toLowerCase() === name.toLowerCase()
        );
        if (name && !taken) break;
        alert("That name is empty or already taken, try another");
    }

    const newNumber = generateAccountNumber();
    while (true) {
        const password = input("Set your password (4 digits):");
        const confirmPassword = input("Confirm the password:");

        if (!/^\d{4}$/.test(password)) {
            alert("Password must be 4 digits");
        } else if (password !== confirmPassword) {
            alert("Passwords do not match, try again");
        } else {
            accounts[newNumber] = { username: name, password: password, balance: 0 };
            alert(`Account created! Your new account number is ${newNumber}`);
            return;
        }
    }
}

function main() {
    try {
        while (true) {
            // const status = input(
                // "Do you have an account? Type (y) to Login or type (n) to Create an account:"
            // ).toLowerCase();

            // if (status === "y") 
                login();
            // else if (status === "n") createAccount();
            // else alert("Invalid input");
        }
    } 
    catch (error) {
        if (error.message !== "exit") throw error;
        alert("Goodbye!");
    }
}

main();
