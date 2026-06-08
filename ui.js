import { formatCurrency, formatDate } from "./utils.js";

export function populateCategorySelect(select, type, selectedValue = "") {
  const categories = type === "income"
    ? ["Salary", "Freelance", "Investment", "Gift", "Other"]
    : ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Health", "Other"];

  select.innerHTML = categories
    .map(
      (category) =>
        `<option value="${category}"${category === selectedValue ? " selected" : ""}>${category}</option>`
    )
    .join("");
}

export function renderSummary({ income, expense, balance }) {
  document.getElementById("total-income").textContent = formatCurrency(income);
  document.getElementById("total-expense").textContent = formatCurrency(expense);

  const balanceEl = document.getElementById("total-balance");
  balanceEl.textContent = formatCurrency(balance);
  balanceEl.classList.toggle("summary__value--negative", balance < 0);
}

export function renderTransactionList(transactions, onDelete) {
  const list = document.getElementById("transaction-list");
  const emptyState = document.getElementById("empty-state");

  list.innerHTML = "";

  if (transactions.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  for (const transaction of transactions) {
    const item = document.createElement("li");
    item.className = `transaction transaction--${transaction.type}`;
    item.dataset.id = transaction.id;

    const amountPrefix = transaction.type === "income" ? "+" : "-";

    item.innerHTML = `
      <div class="transaction__main">
        <div class="transaction__top">
          <span class="transaction__category">${transaction.category}</span>
          <span class="transaction__amount">${amountPrefix}${formatCurrency(transaction.amount)}</span>
        </div>
        <div class="transaction__meta">
          <span>${formatDate(transaction.date)}</span>
          ${transaction.note ? `<span class="transaction__note">${escapeHtml(transaction.note)}</span>` : ""}
        </div>
      </div>
      <button type="button" class="btn btn--danger btn--small" data-action="delete" aria-label="Delete transaction">
        Delete
      </button>
    `;

    item.querySelector('[data-action="delete"]').addEventListener("click", () => {
      onDelete(transaction.id);
    });

    list.appendChild(item);
  }
}

export function showFormError(message) {
  const errorEl = document.getElementById("form-error");
  if (!message) {
    errorEl.hidden = true;
    errorEl.textContent = "";
    return;
  }
  errorEl.hidden = false;
  errorEl.textContent = message;
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const toggle = document.getElementById("theme-toggle");
  toggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
