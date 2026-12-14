
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");
const tasksCount = document.getElementById("tasks-count");
const completedCount = document.getElementById("completed-count");

let tasks = [];

try {
  tasks = JSON.parse(localStorage.getItem("myTasks")) || [];
} catch (error) {
  tasks = [];
}

function saveTasks() {
  localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function showMessage(message) {
  Swal.fire({
    icon: "success",
    title: message,
    confirmButtonText: "OK",
    confirmButtonColor: "#7060dc"
  });
}

function showTasks() {
  taskList.replaceChildren();
  emptyMessage.hidden = tasks.length > 0;

  tasks.forEach(function (task) {
    const listItem = document.createElement("li");
    listItem.className = "task-item";

    if (task.completed) {
      listItem.classList.add("completed");
    }

    const taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.textContent = task.text;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const finishButton = document.createElement("button");
    finishButton.className = "finish-button";
    finishButton.textContent = task.completed ? "Undo" : "Finish";

    finishButton.addEventListener("click", function () {
      task.completed = !task.completed;

      saveTasks();
      showTasks();

      if (task.completed) {
        showMessage("Task Completed!");
      } else {
        showMessage("Task Reopened!");
      }
    });

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
      tasks = tasks.filter(function (item) {
        return item.id !== task.id;
      });

      saveTasks();
      showTasks();
      showMessage("Task Deleted!");
    });

    actions.append(finishButton, deleteButton);
    listItem.append(taskText, actions);
    taskList.appendChild(listItem);
  });

  tasksCount.textContent = tasks.length;

  completedCount.textContent = tasks.filter(function (task) {
    return task.completed;
  }).length;
}

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskText = taskInput.value.trim();

  if (taskText === "") {
    taskInput.focus();
    return;
  }

  tasks.push({
    id: Date.now(),
    text: taskText,
    completed: false
  });

  taskInput.value = "";

  saveTasks();
  showTasks();
  showMessage("You Added New Task!");

  taskInput.focus();
});

showTasks();