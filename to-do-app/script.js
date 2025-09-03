const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const list = document.getElementById("taskList");
const counter = document.getElementById("counter");

// Load tasks on page load
window.onload = () => {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach(task => addTaskToDOM(task.text, task.completed));
  updateCounter();
};

// Add task
addBtn.onclick = () => {
  const text = input.value.trim();
  if(text) {
    addTaskToDOM(text, false);
    input.value = '';
  }
};

// Add task to DOM
function addTaskToDOM(text, completed) {
  const li = document.createElement("li");
  li.textContent = text;
  if(completed) li.classList.add("completed");

  // slide-in effect
  setTimeout(() => li.classList.add("show"), 10);

  li.onclick = () => {
    li.classList.toggle("completed");
    saveTasks();
    updateCounter();
  };

  list.appendChild(li);
  saveTasks();
  updateCounter();
}

// Clear completed tasks
clearBtn.onclick = () => {
  list.querySelectorAll("li.completed").forEach(li => li.remove());
  saveTasks();
  updateCounter();
}

// Save tasks in localStorage
function saveTasks() {
  const tasks = [];
  list.querySelectorAll("li").forEach(li => {
    tasks.push({text: li.textContent, completed: li.classList.contains("completed")});
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update counter with color feedback
function updateCounter() {
  const total = list.querySelectorAll("li").length;
  const left = list.querySelectorAll("li:not(.completed)").length;
  counter.textContent = `Total tasks: ${total} | Tasks left: ${left}`;
  if(left === 0 && total > 0) {
    counter.style.color = 'green';
  } else {
    counter.style.color = 'orange';
  }
}

