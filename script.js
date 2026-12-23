const form = document.getElementById("expense-form");
const nameInput = document.getElementById("expense-name");
const amountInput = document.getElementById("expense-amount");
const list = document.getElementById("expense-list");
const totalAmount = document.getElementById("total-amount");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function save() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function render() {
  list.innerHTML = "";
  let total = 0;

  expenses.forEach((expense) => {
    const li = document.createElement("li");
    li.className = "expense-item";
    li.innerHTML = `
      <span class="item-name"></span>
      <span class="item-amount">${expense.amount} tk</span>
      <button type="button" class="delete-btn">Remove</button>
    `;

    li.querySelector(".item-name").textContent = expense.name;

    li.querySelector(".delete-btn").addEventListener("click", () => {
      deleteExpense(expense.id);
    });

    list.append(li);
    total += expense.amount;
  });

  totalAmount.textContent = total;
}

function deleteExpense(id) {
  expenses = expenses.filter((expense) => expense.id !== id);
  save();
  render();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const inputName = nameInput.value.trim();
  if (inputName === "") return;

  expenses.push({
    id: Date.now(),
    name: inputName,
    amount: Number(amountInput.value),
  });

  save();
  render();
  form.reset();
});

render();
