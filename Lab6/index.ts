import mongoose from "mongoose";
import TodosDao from "./dao";
const STATES = ["disconnected", "connected", "connecting", "disconnecting"];
export default function Lab6(app) {
  const dao = TodosDao();
  // reports whether Mongoose is connected; never echoes the connection string
  app.get("/lab6/connection", (req, res) => {
    const readyState = mongoose.connection.readyState;
    res.json({
      readyState,
      state: STATES[readyState] ?? "unknown",
      database: mongoose.connection.name,
    });
  });
  app.get("/lab6/todos", async (req, res) => {
    const { completed } = req.query;
    const todos =
      completed === undefined
        ? await dao.findAllTodos()
        : await dao.findTodosByCompleted(completed === "true");
    res.json(todos);
  });
  app.get("/lab6/todos/:todoId", async (req, res) => {
    const todo = await dao.findTodoById(req.params.todoId);
    if (!todo) {
      res.status(404).json({ message: `Todo ${req.params.todoId} not found` });
      return;
    }
    res.json(todo);
  });
  app.post("/lab6/todos", async (req, res) => {
    const todo = await dao.createTodo(req.body);
    res.json(todo);
  });
  app.put("/lab6/todos/:todoId", async (req, res) => {
    const { todoId } = req.params;
    await dao.updateTodo(todoId, req.body);
    res.json(await dao.findTodoById(todoId));
  });
  app.delete("/lab6/todos/:todoId", async (req, res) => {
    const status = await dao.deleteTodo(req.params.todoId);
    res.json(status);
  });
}
