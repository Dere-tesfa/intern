const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Add Task
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <span class="task">${taskText}</span>
    <div class="actions">
      <button class="complete-btn">✔</button>
      <button class="edit-btn">✏</button>
      <button class="delete-btn">🗑</button>
    </div>
  `;
  taskList.appendChild(li);
  taskInput.value = "";

  // Add functionality
  li.querySelector(".complete-btn").addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  li.querySelector(".edit-btn").addEventListener("click", () => {
    const newTask = prompt(
      "Edit your task:",
      li.querySelector(".task").textContent
    );
    if (newTask) li.querySelector(".task").textContent = newTask;
  });

  li.querySelector(".delete-btn").addEventListener("click", () => {
    li.remove();
  });
}
