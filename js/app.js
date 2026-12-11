// Получение HTML-элементов
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");

// Ключ для хранения задач
const STORAGE_KEY = "lightTodoTasks";

// Загружаем задачи при запуске приложения
let tasks = loadTasks();


// Загрузка задач из localStorage
function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    if (savedTasks === null) {
      return [];
    }

    const parsedTasks = JSON.parse(savedTasks);

    if (!Array.isArray(parsedTasks)) {
      return [];
    }

    return parsedTasks.filter(
      (task) =>
        task &&
        typeof task.text === "string" &&
        typeof task.completed === "boolean"
    );
  } catch (error) {
    console.error("Ошибка загрузки задач:", error);
    return [];
  }
}


// Сохранение задач в localStorage
function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Ошибка сохранения задач:", error);
  }
}


// Обновление сообщения о пустом списке
function updateEmptyState() {
  emptyState.hidden = tasks.length > 0;
}

// Функция добавления задачи
function addTask(text) {
  const newTask = {
    text: text,
    completed: false
  };

  tasks.push(newTask);

  saveTasks();
  renderTasks();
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


// Отображение задач на странице
function renderTasks() {
  taskList.replaceChildren();

  tasks.forEach(function (task) {
    const taskItem = document.createElement("li");

    // Чекбокс выполнения
    const taskCheckbox = document.createElement("input");
    taskCheckbox.type = "checkbox";
    taskCheckbox.checked = task.completed;

    taskCheckbox.setAttribute(
      "aria-label",
      `Отметить задачу "${task.text}" как выполненную`
    );

    // Текст задачи
    const taskTextElement = document.createElement("span");
    taskTextElement.classList.add("task-text");
    taskTextElement.textContent = task.text;

    taskTextElement.classList.toggle(
      "completed",
      task.completed
    );

    // Обработка выполнения
    taskCheckbox.addEventListener("change", function () {
      task.completed = taskCheckbox.checked;

      taskTextElement.classList.toggle(
        "completed",
        task.completed
      );

      saveTasks();
    });

    // Кнопка удаления
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.classList.add("delete-btn");
    deleteButton.textContent = "×";

    deleteButton.setAttribute(
      "aria-label",
      `Удалить задачу "${task.text}"`
    );

    // Обработка удаления
    deleteButton.addEventListener("click", function () {
      tasks = tasks.filter(function (currentTask) {
        return currentTask !== task;
      });

      saveTasks();
      renderTasks();
    });

    // Формирование HTML-элемента задачи
    taskItem.appendChild(taskCheckbox);
    taskItem.appendChild(taskTextElement);
    taskItem.appendChild(deleteButton);

    taskList.appendChild(taskItem);
  });

  updateEmptyState();
}


// Первоначальное отображение сохранённых задач
renderTasks();