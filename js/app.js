// Получение HTML-элементов
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");

// Обновление сообщения о пустом списке
function updateEmptyState() {
  emptyState.hidden = taskList.children.length > 0;
}

// Функция добавления задачи
function addTask(text) {
  const taskItem = document.createElement("li");

  // Чекбокс выполнения
  const taskCheckbox = document.createElement("input");
  taskCheckbox.type = "checkbox";
  taskCheckbox.setAttribute(
    "aria-label",
    `Отметить задачу "${text}" как выполненную`
  );

  // Текст задачи
  const taskTextElement = document.createElement("span");
  taskTextElement.classList.add("task-text");
  taskTextElement.textContent = text;

  // Обработка выполнения задачи
  taskCheckbox.addEventListener("change", function () {
    taskTextElement.classList.toggle(
      "completed",
      taskCheckbox.checked
    );
  });

  // Кнопка удаления
  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.classList.add("delete-btn");
  deleteButton.textContent = "×";
  deleteButton.setAttribute(
    "aria-label",
    `Удалить задачу "${text}"`
  );

  // Обработка удаления
  deleteButton.addEventListener("click", function () {
    taskItem.remove();
    updateEmptyState();
  });

  // Добавление элементов в задачу
  taskItem.appendChild(taskCheckbox);
  taskItem.appendChild(taskTextElement);
  taskItem.appendChild(deleteButton);

  // Добавление задачи в список
  taskList.appendChild(taskItem);

  updateEmptyState();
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