const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public")); // ✅ for CSS
app.set("view engine", "ejs");

let tasks = [];

// Home page
app.get("/", (req, res) => {
  res.render("index", { tasks: tasks });
});

// Add task
app.post("/add", (req, res) => {
  const task = req.body.task;
  if (task.trim() !== "") {
    tasks.push(task);
  }
  res.redirect("/");
});

// Delete task
app.post("/delete", (req, res) => {
  const index = req.body.index;
  tasks.splice(index, 1);
  res.redirect("/");
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});