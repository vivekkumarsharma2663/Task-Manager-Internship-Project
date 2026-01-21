const API = "http://localhost:5000";

let editId = null;

// Load tasks
function loadTasks() {
  fetch(API + "/tasks")
    .then(res => res.json())
    .then(data => {
      let html = "";
      data.forEach(task => {
        html += `
          <div class="task ${task.status.toLowerCase()}">
            <h4>${task.title}</h4>
            <p>${task.description}</p>
            <p>Status: ${task.status}</p>

            <button onclick="editTask(${task.id}, '${task.title}', '${task.description}')">
              Edit
            </button>
            <button onclick="toggleStatus(${task.id}, '${task.status}')">
              Toggle Status
            </button>
            <button onclick="deleteTask(${task.id})">
              Delete
            </button>
          </div>
        `;
      });
      document.getElementById("taskList").innerHTML = html;
      document.getElementById("taskCount").innerText = data.length;
    });
}

// Add task
function addTask() {
  let title = document.getElementById("title").value;
  let desc = document.getElementById("desc").value;

  if(!title || !desc) { alert("Please fill all fields"); return; }

  fetch(API + "/tasks", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ title, description: desc })
  })
  .then(() => {
    document.getElementById("title").value = "";
    document.getElementById("desc").value = "";
    loadTasks();
  });
}

// Edit task
function editTask(id, title, desc) {
  editId = id;
  document.getElementById("title").value = title;
  document.getElementById("desc").value = desc;
  document.getElementById("addBtn").style.display = "none";
  document.getElementById("updateBtn").style.display = "inline";
}

// Update task
function updateTask() {
  let title = document.getElementById("title").value;
  let desc = document.getElementById("desc").value;

  if(!title || !desc) { alert("Please fill all fields"); return; }

  fetch(API + "/tasks/" + editId, {
    method: "PUT",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ title, description: desc })
  })
  .then(() => {
    editId = null;
    document.getElementById("title").value = "";
    document.getElementById("desc").value = "";
    document.getElementById("addBtn").style.display = "inline";
    document.getElementById("updateBtn").style.display = "none";
    loadTasks();
  });
}

// Delete task
function deleteTask(id) {
  if(confirm("Are you sure to delete this task?")) {
    fetch(API + "/tasks/" + id, { method: "DELETE" })
    .then(() => loadTasks());
  }
}

// Toggle status
function toggleStatus(id, status) {
  let newStatus = status === "Pending" ? "Completed" : "Pending";
  fetch(API + "/tasks/status/" + id, {
    method: "PUT",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ status: newStatus })
  })
  .then(() => loadTasks());
}

// Initial load
loadTasks();
