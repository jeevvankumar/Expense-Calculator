let total = 0;

function addExpense() {
    const name = document.getElementById("expenseName").value;
    const amount = document.getElementById("expenseAmount").value;

    if (name === "" || amount === "") {
        alert("Please enter valid details");
        return;
    }

    const expenseList = document.getElementById("expenseList");

    const li = document.createElement("li");
    li.innerHTML = `${name} - ₹${amount}`;

    expenseList.appendChild(li);

    total += parseInt(amount);
    document.getElementById("total").innerText = total;

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
}
