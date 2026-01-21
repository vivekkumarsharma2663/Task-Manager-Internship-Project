const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const db = new sqlite3.Database("./database.db");

db.run(`
CREATE TABLE IF NOT EXISTS tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  description TEXT,
  status TEXT
)
`);

// Get all tasks
app.get("/tasks", (req, res) => {
  db.all("SELECT * FROM tasks", [], (err, rows) => {
    if (err) res.send(err);
    else res.send(rows);
  });
});

// Add task
app.post("/tasks", (req, res) => {
  const { title, description } = req.body;
  db.run(
    "INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)",
    [title, description, "Pending"],
    function(err) {
      if(err) res.send(err);
      else res.send({ id: this.lastID });
    }
  );
});

// Update task (Edit title/description)
app.put("/tasks/:id", (req, res) => {
  const id = req.params.id;
  const { title, description } = req.body;
  db.run(
    "UPDATE tasks SET title=?, description=? WHERE id=?",
    [title, description, id],
    function(err) {
      if(err) res.send(err);
      else res.send({ message: "Task updated" });
    }
  );
});

// Delete task
app.delete("/tasks/:id", (req, res) => {
  const id = req.params.id;
  db.run("DELETE FROM tasks WHERE id=?", [id], function(err) {
    if(err) res.send(err);
    else res.send({ message: "Task deleted" });
  });
});

// Toggle status
app.put("/tasks/status/:id", (req, res) => {
  const id = req.params.id;
  const { status } = req.body;
  db.run("UPDATE tasks SET status=? WHERE id=?", [status, id], function(err) {
    if(err) res.send(err);
    else res.send({ message: "Status updated" });
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));
