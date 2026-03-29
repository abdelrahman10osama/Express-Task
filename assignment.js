const express = require("express");
const app = express();

app.use(express.json());

let todos = [];
let idCounter = 1;

// 1) Create Todo
app.post("/api/todos", (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "title is required" });
  }

  const newTodo = {
    id: idCounter++,
    title: title,
    isCompleted: false,
  };

  todos.push(newTodo);

  res.status(201).json(newTodo);
});

// 2) Get All Todos
app.get("/api/todos", (req, res) => {
  res.json(todos);
});

// 3) Get Todo by ID
app.get("/api/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({ message: "todo not found" });
  }

  res.json(todo);
});

// 4) Update Todo
app.put("/api/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({ message: "todo not found" });
  }

  const { title, isCompleted } = req.body;

  if (title !== undefined) {
    todo.title = title;
  }

  if (isCompleted !== undefined) {
    todo.isCompleted = isCompleted;
  }

  res.json(todo);
});

// 5) Delete Todo
app.delete("/api/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = todos.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "todo not found" });
  }

  todos.splice(index, 1);

  res.status(204).send();
});

// Bonus: Search
app.get("/api/todos/search", (req, res) => {
  const { title } = req.query;

  if (!title) {
    return res.json(todos);
  }

  const result = todos.filter((t) =>
    t.title.toLowerCase().includes(title.toLowerCase())
  );

  res.json(result);
});

app.listen(3000, () => {
  console.log("server running on port 3000");
});