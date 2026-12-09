const form = document.querySelector("#transaction-form");
const descriptionInput = document.querySelector("#description");
const amountInput = document.querySelector("#amount");
const typeInput = document.querySelector("#type");
const list = document.querySelector("#transaction-list");
const empty = document.querySelector("#empty");

let transactions = JSON.parse(localStorage.getItem("pocketplan-data") || "[]");

const money = value => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR"
}).format(value);

function save() {
  localStorage.setItem("pocketplan-data", JSON.stringify(transactions));
}

function render() {
  const income = transactions
    .filter(item => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);
  const expenses = transactions
    .filter(item => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  document.querySelector("#income").textContent = money(income);
  document.querySelector("#expense").textContent = money(expenses);
  document.querySelector("#balance").textContent = money(income - expenses);

  list.innerHTML = "";
  transactions.forEach(item => {
    const row = document.createElement("li");
    row.className = "transaction";

    const details = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = item.description;
    const date = document.createElement("small");
    date.textContent = `${item.type} · ${item.date}`;
    details.append(title, date);

    const amount = document.createElement("strong");
    amount.textContent = `${item.type === "income" ? "+" : "−"}${money(item.amount)}`;
    amount.className = item.type === "income" ? "positive" : "negative";

    const remove = document.createElement("button");
    remove.className = "remove";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", `Remove ${item.description}`);
    remove.addEventListener("click", () => {
      transactions = transactions.filter(entry => entry.id !== item.id);
      save();
      render();
    });

    const right = document.createElement("div");
    right.append(amount, remove);
    row.append(details, right);
    list.append(row);
  });
  empty.hidden = transactions.length > 0;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  if (!description || !Number.isFinite(amount) || amount <= 0) return;

  transactions.unshift({
    id: Date.now(),
    description,
    amount,
    type: typeInput.value,
    date: new Date().toLocaleDateString("en-IN")
  });

  save();
  form.reset();
  render();
});

render();
