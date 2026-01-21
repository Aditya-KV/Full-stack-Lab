
let currentBalance = 1000;


const balanceDisplay = document.getElementById('balance');
const amountInput = document.getElementById('amount');
const message = document.getElementById('message');

const depositBtn = document.getElementById('depositBtn');
const withdrawBtn = document.getElementById('withdrawBtn');

function updateUI(newBalance) {
    currentBalance = newBalance;
    balanceDisplay.textContent = currentBalance;
    message.textContent = ""; 
    amountInput.value = "";  
}

function showError(text) {
    message.textContent = text;
}


depositBtn.addEventListener('click', () => {
    const amount = parseFloat(amountInput.value);

    if (isNaN(amount) || amount <= 0) {
        showError("Invalid amount!");
    } else {
        updateUI(currentBalance + amount);
    }
});

withdrawBtn.addEventListener('click', () => {
    const amount = parseFloat(amountInput.value);

    if (isNaN(amount) || amount <= 0) {
        showError("Invalid amount!");
    } else if (amount > currentBalance) {
        showError("Insufficient funds!");
    } else {
        updateUI(currentBalance - amount);
    }
});