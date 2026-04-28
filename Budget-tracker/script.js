const incomeForm = document.getElementById("incomeForm");
const expenseForm = document.getElementById("expenseForm");
const totalIncomeEl = document.getElementById("totalIncome");
const totalExpensesEl = document.getElementById("totalExpenses");
const remainingBalanceEl = document.getElementById("remainingBalance");
const expenseTableBody = document.getElementById("expenseTableBody");
const incomeTableBody = document.getElementById("incomeTableBody");
const categoryFilter = document.getElementById("categoryFilter");
const clearDataBtn = document.getElementById("clearDataBtn");

let incomes = JSON.parse(localStorage.getItem("incomes")) || [];
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function formatMoney(amount) {
  return "$" + Number(amount).toFixed(2);
}

function saveData() {
  localStorage.setItem("incomes", JSON.stringify(incomes));
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function calculateSummary() {
  const totalIncome = incomes.reduce((sum, item) => sum + Number(item.amount), 0);
  const totalExpenses = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
  const balance = totalIncome - totalExpenses;

  totalIncomeEl.textContent = formatMoney(totalIncome);
  totalExpensesEl.textContent = formatMoney(totalExpenses);
  remainingBalanceEl.textContent = formatMoney(balance);

  remainingBalanceEl.style.color = balance < 0 ? "#dc3545" : "#1f9d55";
}

function renderExpenses() {
  const selectedCategory = categoryFilter.value;

  const filteredExpenses = selectedCategory === "All"
    ? expenses
    : expenses.filter(expense => expense.category === selectedCategory);

  expenseTableBody.innerHTML = "";

  if (filteredExpenses.length === 0) {
    expenseTableBody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-row">No expenses found.</td>
      </tr>
    `;
    return;
  }

  filteredExpenses.forEach(expense => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${expense.title}</td>
      <td>${expense.category}</td>
      <td>${expense.date}</td>
      <td>${formatMoney(expense.amount)}</td>
      <td>
        <button class="delete-btn" onclick="deleteExpense(${expense.id})">Delete</button>
      </td>
    `;

    expenseTableBody.appendChild(row);
  });
}

function renderIncomes() {
  incomeTableBody.innerHTML = "";

  if (incomes.length === 0) {
    incomeTableBody.innerHTML = `
      <tr>
        <td colspan="4" class="empty-row">No income records found.</td>
      </tr>
    `;
    return;
  }

  incomes.forEach(income => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${income.source}</td>
      <td>${income.date}</td>
      <td>${formatMoney(income.amount)}</td>
      <td>
        <button class="delete-btn" onclick="deleteIncome(${income.id})">Delete</button>
      </td>
    `;

    incomeTableBody.appendChild(row);
  });
}

incomeForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const source = document.getElementById("incomeSource").value.trim();
  const amount = document.getElementById("incomeAmount").value;
  const date = document.getElementById("incomeDate").value;

  if (source === "" || amount <= 0 || date === "") {
    alert("Please enter valid income information.");
    return;
  }

  incomes.push({
    id: Date.now(),
    source,
    amount: Number(amount),
    date
  });

  saveData();
  incomeForm.reset();
  updateUI();
});

expenseForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const title = document.getElementById("expenseTitle").value.trim();
  const amount = document.getElementById("expenseAmount").value;
  const category = document.getElementById("expenseCategory").value;
  const date = document.getElementById("expenseDate").value;

  if (title === "" || amount <= 0 || category === "" || date === "") {
    alert("Please enter valid expense information.");
    return;
  }

  expenses.push({
    id: Date.now(),
    title,
    amount: Number(amount),
    category,
    date
  });

  saveData();
  expenseForm.reset();
  updateUI();
});

function deleteExpense(id) {
  expenses = expenses.filter(expense => expense.id !== id);
  saveData();
  updateUI();
}

function deleteIncome(id) {
  incomes = incomes.filter(income => income.id !== id);
  saveData();
  updateUI();
}

categoryFilter.addEventListener("change", renderExpenses);

clearDataBtn.addEventListener("click", function() {
  const confirmDelete = confirm("Are you sure you want to delete all saved data?");

  if (!confirmDelete) {
    return;
  }

  incomes = [];
  expenses = [];
  saveData();
  updateUI();
});

function updateUI() {
  calculateSummary();
  renderExpenses();
  renderIncomes();
}

updateUI();