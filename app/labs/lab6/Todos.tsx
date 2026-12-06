"use client";
import { useState } from "react";
import * as client from "./client";
import type { Todo } from "./client";

export default function Lab6Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("Learn Mongoose");
  const [message, setMessage] = useState("");
  const run = async (action: () => Promise<void>) => {
    try {
      await action();
    } catch (error) {
      setMessage((error as Error).message);
    }
  };
  const fetchTodos = () => run(async () => {
    const all = await client.findAllTodos();
    setTodos(all);
    setMessage(`Retrieved ${all.length} todos`);
  });
  const fetchCompleted = () => run(async () => {
    const completed = await client.findCompletedTodos();
    setTodos(completed);
    setMessage(`Completed: ${completed.length}`);
  });
  const createTodo = () => run(async () => {
    const todo = await client.createTodo({ title, completed: false });
    setTodos([...todos, todo]);
    setMessage(`Created ${todo.title}`);
  });
  const findById = (todoId: string) => run(async () => {
    const todo = await client.findTodoById(todoId);
    setMessage(`Found by id: ${JSON.stringify(todo)}`);
  });
  const toggleTodo = (todo: Todo) => run(async () => {
    const updated = await client.updateTodo({ ...todo, completed: !todo.completed });
    setTodos(todos.map((t) => (t._id === todo._id ? updated : t)));
    setMessage(`Updated ${updated.title}`);
  });
  const deleteTodo = (todo: Todo) => run(async () => {
    await client.deleteTodo(todo._id);
    setTodos(todos.filter((t) => t._id !== todo._id));
    setMessage(`Deleted ${todo.title}`);
  });
  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <div className="mb-2 flex flex-wrap gap-2">
        <button type="button" id="wd-lab6-fetch-todos" onClick={fetchTodos}
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white">Find all</button>
        <button type="button" id="wd-lab6-fetch-completed" onClick={fetchCompleted}
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white">Find completed</button>
        <button type="button" id="wd-lab6-create-todo" onClick={createTodo}
          className="rounded bg-green-600 px-3 py-1.5 text-sm text-white">Create</button>
      </div>
      <input id="wd-lab6-todo-title" value={title} onChange={(e) => setTitle(e.target.value)}
        className="mb-2 rounded border border-neutral-300 px-2 py-1" />
      <p id="wd-lab6-todo-message" className="text-sm text-neutral-600">{message}</p>
      <ul className="m-0 list-none p-0">
        {todos.map((todo) => (
          <li key={todo._id} className="mb-1 flex flex-wrap items-center gap-2 rounded border border-neutral-200 px-2 py-1">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={todo.completed} onChange={() => toggleTodo(todo)} />
              <span className={todo.completed ? "line-through" : ""}
                style={todo.completed ? { textDecoration: "line-through" } : undefined}>
                {todo.title}
              </span>
            </label>
            <button type="button" onClick={() => findById(todo._id)}
              className="rounded bg-neutral-200 px-2 py-0.5 text-xs">By id</button>
            <button type="button" onClick={() => deleteTodo(todo)}
              className="rounded bg-red-600 px-2 py-0.5 text-xs text-white">Delete</button>
          </li>
        ))}
      </ul>
      <hr />
    </div>
  );
}
