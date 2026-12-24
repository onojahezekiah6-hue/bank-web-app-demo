const $ = s => document.querySelector(s);

window.addEventListener("load", () => {
  setTimeout(() => $("#loader").classList.add("hide"), 650);
});
function signopts() {
    document.getElementById("password").style.display = "none";
    document.getElementById("set-password").style.display = "block";
    document.getElementById("confirm-password").style.display = "block";
    document.getElementById("signup-btn").style.display = "block";
    document.getElementById("login-btn").style.display = "none";
    document.getElementById("login-heading").style.display = "none";
    document.getElementById("signup-heading").style.display = "block";
    document.getElementById("forgot-password").style.display = "none";
    document.getElementById("login-link").style.display = "block";
    document.getElementById("signup-link").style.display = "none";
}
function logopts() {
    document.getElementById("password").style.display = "block";
    document.getElementById("set-password").style.display = "none";
    document.getElementById("confirm-password").style.display = "none";
    document.getElementById("signup-btn").style.display = "none";
    document.getElementById("login-btn").style.display = "block";
    document.getElementById("login-heading").style.display = "block";
    document.getElementById("signup-heading").style.display = "none";
    document.getElementById("forgot-password").style.display = "block";
    document.getElementById("login-link").style.display = "none";
    document.getElementById("signup-link").style.display = "block";
}
let accounts = {
    "7049193487": { username: "Hezekiah", password: "2010", balance: 100000 , savings: 0},
    "9138419838": { username: "Peter", password: "2008", balance: 130000 , savings: 0},
    "8150429797": { username: "Mummy", password: "1980", balance: 230000 , savings: 0},
    "8150429792": { username: "Daddy", password: "1973", balance: 700000 , savings: 0},
    "8110811707": { username: "Elizabeth", password: "2004", balance: 200000 , savings: 0},
};
function storeLogValues() {
    localStorage.setItem("username", document.getElementById("username").value);
    localStorage.setItem("password", document.getElementById("password").value);
    window.location.href = "dashboard.html";
}
function verifyLogin() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    let found = false;

    // go through every account number
    for (let accNo in accounts) {
        if (accounts[accNo].username === username && accounts[accNo].password === password) {
            found = true;
            break;
        }
    }

    if (found) {
        storeLogValues();
    } else {
        document.getElementById('wrong-password').innerText = "Wrong Username or Password";
    }
}