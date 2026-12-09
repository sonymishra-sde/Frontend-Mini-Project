const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const count = document.querySelector("#task-count");
const empty = document.querySelector("#empty-state");
const filters = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("taskflow-tasks") || "[]");
let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
}

function renderTasks() {
  list.innerHTML = "";
  const visibleTasks = tasks.filter(task =>
    currentFilter === "all" ||
    (currentFilter === "active" && !task.completed) ||
    (currentFilter === "done" && task.completed)
  );

  visibleTasks.forEach(task => {
    const item = document.createElement("li");
    item.className = `task ${task.completed ? "done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Mark task complete");
    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const text = document.createElement("span");
    text.textContent = task.title;

    const remove = document.createElement("button");
    remove.className = "delete";
    remove.textContent = "Delete";
    remove.addEventListener("click", () => {
      tasks = tasks.filter(entry => entry.id !== task.id);
      saveTasks();
      renderTasks();
    });

    item.append(checkbox, text, remove);
    list.append(item);
  });

  const remaining = tasks.filter(task => !task.completed).length;
  count.textContent = `${remaining} active · ${tasks.length} total`;
  empty.hidden = visibleTasks.length > 0;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  tasks.unshift({ id: Date.now(), title, completed: false });
  input.value = "";
  saveTasks();
  renderTasks();
});

filters.forEach(button => button.addEventListener("click", () => {
  currentFilter = button.dataset.filter;
  filters.forEach(filter => filter.classList.toggle("active", filter === button));
  renderTasks();
}));

renderTasks();
