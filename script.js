const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const dueDate = document.getElementById("due-date");

function addTask() {
  if (inputBox.value.trim() === "") {
    alert("Enter a Task !");
    return;
  } else {
    let li = document.createElement("li");

    let taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.textContent = inputBox.value;
    li.appendChild(taskText);

    let selectedDate = dueDate.value;
    let dateText = document.createElement("small");
    dateText.className = "due-date-text";

    if (selectedDate !== "") {
      dateText.textContent = "Due: " + selectedDate;
    } else {
      dateText.textContent = "No due date";
    }

    li.appendChild(dateText);

    listContainer.appendChild(li);
    let editBtn = document.createElement("button");
    editBtn.innerHTML = "Edit";
    editBtn.className = "edit-btn";
    li.appendChild(editBtn);
    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);
  }
  inputBox.value = "";
  dueDate.value = "";
  saveData();
  updateCounter();
}

listContainer.addEventListener(
  "click",
  function (e) {
    if (e.target.classList.contains("edit-btn")) {
      let task = e.target.parentElement;
      let newTask = prompt(
        "Edit your task:",
        task.querySelector(".task-text").textContent,
      );
      if (newTask !== null && newTask.trim() !== "") {
        task.querySelector(".task-text").textContent = newTask.trim();
        saveData();
        updateCounter();
      }
      return;
    }
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("check");
      saveData();
      updateCounter();
    } else if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
      saveData();
      updateCounter();
    }
  },
  false,
);

function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
  listContainer.innerHTML = localStorage.getItem("data") || "";
  updateCounter();
}
showTask();

function updateCounter() {
  let total = listContainer.querySelectorAll("li").length;
  let completed = listContainer.querySelectorAll("li.check").length;
  let pending = total - completed;

  document.getElementById("total-tasks").textContent = total;
  document.getElementById("completed-tasks").textContent = completed;
  document.getElementById("pending-tasks").textContent = pending;
}

const themeToggle = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "☀️ Light Mode";
}

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeToggle.textContent = "☀️ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
});
