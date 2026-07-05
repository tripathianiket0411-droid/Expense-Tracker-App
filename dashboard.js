let addTransaction = document.querySelector(".add-btn")
let transForm = document.querySelector(".hello")
let closeBtn = document.querySelector("#closeBtn")
let transactionForm = document.querySelector("#transactionForm")
let type = document.querySelector("#type")
let desc = document.querySelector("#desc")
let amount = document.querySelector("#amount")
let tableBody = document.querySelector("#tableBody")
let currentBalanceEl = document.querySelector("#currentBalance");
let totalIncomeEl = document.querySelector("#totalIncome");
let totalExpenseEl = document.querySelector("#totalExpense");
let totalTransactions = document.querySelector("#totalTransactions")
let search = document.querySelector("#search");
let filter = document.querySelector("#filter");

let resetBtn = document.querySelector(".reset-btn");




resetBtn.addEventListener("click", () => {

    let confirmReset = confirm("Are you sure you want to delete all data?");

    if (!confirmReset) {
        return;
    }

    localStorage.removeItem("transactions");

    display();
    update();
    renderChart();

});


let chart;



let editIndex = -1;


addTransaction.addEventListener("click", () => {
    transForm.style.display = "flex";

})

closeBtn.addEventListener("click", () => {

    transForm.style.display = "none";
})

transactionForm.addEventListener("submit", (e) => {
    e.preventDefault();


    if (type.value === "" || desc.value.trim() === "" || amount.value.trim() === "") {
        alert("Please fill all the fields");
        return;
    }


    if (Number(amount.value) <= 0) {
        alert("Please enter a valid amount");
        return;
    }


    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];


    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((transaction) => {
        if (transaction.type === "Income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }
    });

    let currentBalance = totalIncome - totalExpense;


    if (type.value === "Expense" && Number(amount.value) > currentBalance) {
        alert("Insufficient Balance!");
        return;
    }


    let transaction = {
        type: type.value,
        description: desc.value.trim(),
        amount: Number(amount.value),
    };


    if (editIndex === -1) {
        transactions.push(transaction);
    } else {
        transactions[editIndex] = transaction;
        editIndex = -1;
    }
    localStorage.setItem("transactions", JSON.stringify(transactions));


    transactionForm.reset();


    transForm.style.display = "none";


    display();
    update();
    renderChart();
});


function display() {

    console.log("display called");
    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

    tableBody.innerHTML = "";

    let filteredTransactions = transactions
        .map((transaction, index) => ({ transaction, index }))
        .filter((item) =>
            item.transaction.description
                .toLowerCase()
                .includes(search.value.toLowerCase())
        );
    if (filter.value !== "All") {
        filteredTransactions = filteredTransactions.filter((item) => {
            return item.transaction.type === filter.value;
        });
    }


    filteredTransactions.forEach((item) => {

        let transaction = item.transaction;
        let index = item.index;

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${new Date().toLocaleDateString()}</td>
            <td>${transaction.description}</td>
            <td>${transaction.type}</td>
            <td>₹${transaction.amount}</td>
            <td><button class="delete-btn" data-index="${index}">Delete</button></td>
            <td><button class="edit-btn" data-index="${index}">Edit</button></td>
        `;



        let deleteBtn = row.querySelector(".delete-btn");

        deleteBtn.addEventListener("click", () => {

            if (!confirm("Are you sure you want to delete this transaction?")) {
                return;
            }
            transactions.splice(index, 1);

            localStorage.setItem("transactions", JSON.stringify(transactions));

            display();
            update();
            renderChart();
        });

        let editBtn = row.querySelector(".edit-btn");
        editBtn.addEventListener("click", () => {

            editIndex = index;

            transForm.style.display = "flex";

            type.value = transaction.type;
            desc.value = transaction.description;
            amount.value = transaction.amount;
        });

        tableBody.appendChild(row);
    });

}

display();


function update() {
    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((transaction) => {
        if (transaction.type === "Income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }
    });


    currentBalanceEl.textContent = `₹${totalIncome - totalExpense}`;

    totalIncomeEl.textContent = `₹${totalIncome}`;
    totalExpenseEl.textContent = `₹${totalExpense}`;
    totalTransactions.textContent = transactions.length;
}

update();

search.addEventListener("input", () => {
    display();
});


filter.addEventListener("change", () => {
    display();
});



function renderChart() {
    console.log("renderChart called");
    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

    let income = 0;
    let expense = 0;

    transactions.forEach((item) => {
        if (item.type === "Income") {
            income += Number(item.amount);
        } else {
            expense += Number(item.amount);
        }
    });

    let ctx = document.getElementById("expenseChart");

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {
        type: "bar",

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    labels: {
                        color: "#000",
                        font: {
                            size: 16,
                            weight: "bold"
                        }
                    }
                }
            },

            scales: {
                x: {
                    ticks: {
                        color: "#000",
                        font: {
                            size: 16,
                            weight: "bold"
                        }
                    }
                },
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: "#000",
                        font: {
                            size: 14,
                            weight: "bold"
                        }
                    }
                }
            }
        },

        data: {
            labels: ["Income", "Expense"],

            datasets: [
                {
                    label: "Income",
                    data: [income, 0],
                    backgroundColor: "#16a34a"
                },
                {
                    label: "Expense",
                    data: [0, expense],
                    backgroundColor: "#dc2626"
                }
            ]
        }
    });

}


renderChart();



let darkToggle = document.querySelector("#darkToggle");


if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    darkToggle.checked = true;
}


darkToggle.addEventListener("change", () => {
    if (darkToggle.checked) {
        document.body.classList.add("dark");
        localStorage.setItem("theme", "dark");
    } else {
        document.body.classList.remove("dark");
        localStorage.setItem("theme", "light");
    }
});


let userName = document.querySelector("#userName");



function updateName() {

    let name = localStorage.getItem("name") ||
        localStorage.getItem("loggedInUser");

    if (userName && name) {
        userName.textContent = name;
    }
}

updateName();


window.addEventListener("profileUpdated", updateName);


let logoutBtn = document.querySelector("#logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {

        localStorage.removeItem("loggedInUser");
        localStorage.removeItem("currency");
        localStorage.removeItem("theme");


        window.location.href = "register.html";

    });
}