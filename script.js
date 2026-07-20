function saveReceipt() {

    let product = document.getElementById("product").value;
    let date = document.getElementById("date").value;
    let warranty = document.getElementById("warranty").value;

    if (product === "" || date === "" || warranty === "") {
        alert("Please fill all fields.");
        return;
    }

    let list = document.getElementById("receiptList");

    let item = document.createElement("li");

    item.textContent =
        "Product: " + product +
        " | Purchase Date: " + date +
        " | Warranty: " + warranty + " months";

    list.appendChild(item);

    document.getElementById("product").value = "";
    document.getElementById("date").value = "";
    document.getElementById("warranty").value = "";
}

function scanReceipts() {
    alert("Scan Receipts here!");
    }

function warrantyAlerts() {
    alert("🔔 Warranty reminders will appear here!");
}

function secureStorage() {
    alert("🔒 Your receipts are stored securely!");
}