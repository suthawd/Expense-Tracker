import {
  addTransaction,
  deleteTransaction,
  getTheme,
  getTransactions,
  saveTheme,
} from "./storage.js";
import {
  applyTheme,
  populateCategorySelect,
  renderSummary,
  renderTransactionList,
  showFormError,
} from "./ui.js";
import {
  currentMonthString,
  generateId,
  getMonthFromDate,
  parseAmount,
  todayString,
} from "./utils.js";

const form = document.getElementById("transaction-form");
const typeSelect = document.getElementById("type");
const categorySelect = document.getElementById("category");
const dateInput = document.getElementById("date");
const filterMonth = document.getElementById("filter-month");
const filterType = document.getElementById("filter-type");
const themeToggle = document.getElementById("theme-toggle");

let transactions = getTransactions();

function getFilteredTransactions() {
  const month = filterMonth.value;
  const type = filterType.value;

  return transactions.filter((transaction) => {
    const matchesMonth = !month || getMonthFromDate(transaction.date) === month;
    const matchesType = type === "all" || transaction.type === type;
    return matchesMonth && matchesType;
  });
}

function calculateSummary(items) {
  return items.reduce(
    (acc, transaction) => {
      if (transaction.type === "income") {
        acc.income += transaction.amount;
      } else {
        acc.expense += transaction.amount;
      }
      acc.balance = acc.income - acc.expense;
      return acc;
    },
    { income: 0, expense: 0, balance: 0 }
  );
}

function refresh() {
  const filtered = getFilteredTransactions();
  renderTransactionList(filtered, handleDelete);
  renderSummary(calculateSummary(filtered));
}

function handleDelete(id) {
  transactions = deleteTransaction(id);
  refresh();
}

function handleSubmit(event) {
  event.preventDefault();
  showFormError("");

  const formData = new FormData(form);
  const type = formData.get("type");
  const amount = parseAmount(formData.get("amount"));
  const category = String(formData.get("category") || "").trim();
  const date = String(formData.get("date") || "").trim();
  const note = String(formData.get("note") || "").trim();

  if (!amount) {
    showFormError("Enter a valid amount greater than zero.");
    return;
  }

  if (!date) {
    showFormError("Choose a date for this transaction.");
    return;
  }

  const transaction = {
    id: generateId(),
    type,
    amount,
    category,
    date,
    note,
    createdAt: new Date().toISOString(),
  };

  transactions = addTransaction(transaction);
  form.reset();
  dateInput.value = todayString();
  populateCategorySelect(categorySelect, typeSelect.value);
  refresh();
}

function handleTypeChange() {
  populateCategorySelect(categorySelect, typeSelect.value);
}

function handleThemeToggle() {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  saveTheme(nextTheme);
  applyTheme(nextTheme);
}

function init() {
  applyTheme(getTheme());
  populateCategorySelect(categorySelect, typeSelect.value);
  dateInput.value = todayString();
  filterMonth.value = currentMonthString();

  typeSelect.addEventListener("change", handleTypeChange);
  form.addEventListener("submit", handleSubmit);
  filterMonth.addEventListener("change", refresh);
  filterType.addEventListener("change", refresh);
  themeToggle.addEventListener("click", handleThemeToggle);

  refresh();
}

init();
