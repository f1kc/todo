// находми элементы на странице
const form = document.querySelector("#form");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#tasksList");
const emptyList = document.querySelector("#emptyList");
const container = document.querySelector(".container");

// добавление задчи
form.addEventListener("submit", addTask);

// удаление задачи
taskList.addEventListener("click", handleTaskClick);

for (var i = 0, len = localStorage.length; i < len; ++i) {
  if (localStorage.key(i).startsWith("task-")) {
    // ВАЖНО: не используем innerHTML +=, чтобы не пересоздавать DOM и не терять ссылки на элементы
    taskList.insertAdjacentHTML(
      "beforeend",
      localStorage.getItem(localStorage.key(i))
    );
  }
}

// скрываем emptyList, если есть задачи
const checkEmptyList = () => {
  console.log("checkEmptyList", taskList.children.length);
  // считаем реальные задачи, исключая placeholder пустого списка
  const tasksCount = taskList.querySelectorAll(".task-item").length;
  if (tasksCount > 0) {
    emptyList.classList.add("none");
  } else {
    emptyList.classList.remove("none");
  }
};

checkEmptyList();

// фунции
function addTask(event) {
  // отменяем отправку формы
  event.preventDefault();

  // достаем текст задачи из поля ввода
  const taskText = taskInput.value;
  const taskId = `task-${Date.now()}`;

  // формируем разметку для новой задачи
  const taskHTML = `<li class="list-group-item d-flex justify-content-between task-item" id="${taskId}" >
          <span class="task-title">${taskText}</span>
          <div class="task-item__buttons">
            <button type="button" data-action="done" class="btn-action">
             <img src="./img/tick.svg" alt="Done" width="18" height="18">
            </button>
            <button type="button" data-action="delete" class="btn-action">
               <img src="./img/cross.svg" alt="Done" width="18" height="18">
            </button>
          </div>
        </li>`;

  // добавим задачу на страницу
  taskList.insertAdjacentHTML("beforeend", taskHTML);
  // скрываем блок "список дел пуст", если задач больше 0

  // очищяем поле ввода и возвращаем на него фокус
  taskInput.value = "";
  taskInput.focus();

  // сохраняем задачу в локальное хранилище
  saveTaskToLocalstorage(taskId, taskHTML);
}

function handleTaskClick(event) {
  // обработка удаления задачи
  if (event.target.dataset.action === "delete") {
    const parenNode = event.target.closest(".list-group-item");
    parenNode.remove();
    deleteTaskFormLocalstorage(parenNode.id);
    // обновляем состояние пустого списка
    checkEmptyList();
    return;
  }

  // обработка завершения задачи
  if (event.target.dataset.action === "done") {
    const parentNode = event.target.closest(".list-group-item");
    const taskTitle = parentNode.querySelector(".task-title");
    taskTitle.classList.toggle("task-title--done");
    // сохраняем обновлённый html задачи в localStorage
    saveTaskToLocalstorage(parentNode.id, parentNode.outerHTML);
    // можно добавить сохранение состояния в localStorage, если нужно
    return;
  }
}

const saveTaskToLocalstorage = (taskId, taskHTML) => {
  localStorage.setItem(taskId, taskHTML);
  checkEmptyList();
};

const deleteTaskFormLocalstorage = (taskId) => {
  localStorage.removeItem(taskId);
  checkEmptyList();
};
