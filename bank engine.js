const $ = s => document.querySelector(s);
window.addEventListener("load", () => {
    setTimeout(() => $("#loader").classList.add("hide"), 650);
});

function hide(){
    document.getElementById("balance-digits").innerText = "********";
    document.getElementById("show-button").style.display = "block";
    document.getElementById("hide-button").style.display = "none";
    document.getElementById("transactions-label").style.marginLeft = "1006px"
}
function show(){
    document.getElementById("balance-digits").innerText = accounts[accNo].balance.toLocaleString();
    document.getElementById("hide-button").style.display = "block";
    document.getElementById("show-button").style.display = "none";
    document.getElementById("transactions-label").style.marginLeft = "1000px"
}
function logout() {
    localStorage.removeItem("username");
    localStorage.removeItem("password");
    window.location.href = "index.html";
}
let accounts = {
    "7049193487": { username: "Hezekiah", password: "2010", balance: 100000 , savings: 0},
    "9138419838": { username: "Peter", password: "2008", balance: 130000 , savings: 0},
    "8150429797": { username: "Mummy", password: "1980", balance: 230000 , savings: 0},
    "8150429792": { username: "Daddy", password: "1973", balance: 700000 , savings: 0},
    "8110811707": { username: "Elizabeth", password: "2004", balance: 200000 , savings: 0},
};

const username = (localStorage.getItem("username") || "").trim().toLowerCase();

const accNo = Object.keys(accounts).find(
    number => accounts[number].username.toLowerCase() === username
);

if (accNo) {
    document.getElementById("user").innerText = accounts[accNo].username;
    document.getElementById("balance-digits").innerText = accounts[accNo].balance.toLocaleString();
    document.getElementById("savings-balance").innerText = accounts[accNo].savings.toLocaleString();
} else {
    // nobody is logged in, so go back to the login page
    window.location.href = "index.html";
}

function transfer(senderAccount, recipientAccount, amount) {
  // Input from prompt() or a form is text, so convert it to a number
  amount = Number(amount);

  // Reject text, empty input, zero and negative amounts
  if (!Number.isFinite(amount) || amount <= 0) {
    alert("Enter a valid amount greater than zero.");
    return false;
  }

  // Check that the recipient exists
  if (!Object.hasOwn(accounts, recipientAccount)) {
    alert("Recipient account not found.");
    return false;
  }

  // Stop users from sending money to themselves
  if (String(senderAccount) === String(recipientAccount)) {
    alert("You cannot transfer to your own account.");
    return false;
  }

  // Check that the balance covers the amount
  if (accounts[senderAccount].balance < amount) {
    alert("Insufficient funds.");
    return false;
  }

  // Move the money
  accounts[senderAccount].balance -= amount;
  accounts[recipientAccount].balance += amount;

  alert("Transfer successful. Your new balance is " + accounts[senderAccount].balance);
  return true;
}
function initTransfer(){
    reciaccount = document.getElementById("Recipient-account").value;
    tf = document.getElementById('tf-amount').value;
    transfer(accNo,reciaccount,tf)
}