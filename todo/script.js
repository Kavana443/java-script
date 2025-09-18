<!doctype html>
<html>
<head><meta charset="utf-8"><title>To-Do App</title></head>
<body>
  <h1>To-Do List</h1>
  <input id="taskInput" type="text" placeholder="Enter task">
  <button id="addBtn">Add Task</button>
  <ul id="taskList"></ul>

  <script src="script.js"></script>
</body>
</html>
project-todo/script.js
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
let tasks = [];

addBtn.addEventListener("click", addTask);

function addTask() {
  const task = input.value.trim();
  if (!task) return; // ignore empty

  tasks.push(task);

  const li = document.createElement("li");
  li.innerText = task;
  taskList.appendChild(li);

  input.value = "";
}
