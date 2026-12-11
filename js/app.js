// Получение HTML-элементов
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");

// Функция добавления задачи
function addTask(text) {
  const taskItem = document.createElement("li");

  const taskTextElement = document.createElement("span");
  taskTextElement.classList.add("task-text");

  taskTextElement.textContent = text;

  taskItem.appendChild(taskTextElement);
  taskList.appendChild(taskItem);

  emptyState.hidden = true;
}

// Обработка отправки формы
taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskText = taskInput.value.trim();

  if (taskText === "") {
    taskInput.focus();
    return;
  }

  addTask(taskText);

  taskInput.value = "";
  taskInput.focus();
});