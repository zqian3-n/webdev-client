"use client";

import { useState } from "react";
import * as api from "./client";

export default function Todos() {
  const [todos, setTodos] = useState<api.Todo[]>([]);
  const [title, setTitle] = useState("Learn Mongoose");
  const [completedOnly, setCompletedOnly] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const load = async (onlyCompleted: boolean) => {
    const list = await api.findTodos(onlyCompleted);
    setCompletedOnly(onlyCompleted);
    setTodos(list);
    setMessage(`Retrieved ${list.length} todos`);
  };

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    try {
      await action();
    } catch {
      setMessage("Unable to complete the todo request.");
    } finally {
      setBusy(false);
    }
  };

  const create = async () => {
    await api.createTodo(title.trim());
    await load(false);
  };
  const lookup = async (id: string) => {
    const todo = await api.findTodoById(id);
    setMessage(JSON.stringify(todo));
  };
  const toggle = async (todo: api.Todo) => {
    await api.setCompleted(todo._id, !todo.completed);
    await load(completedOnly);
  };
  const remove = async (id: string) => {
    await api.deleteTodo(id);
    await load(completedOnly);
  };

  return (
    <section id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <fieldset disabled={busy} className="m-0 border-0 p-0">
        <div className="mb-2 flex flex-wrap gap-2">
          <button
            type="button"
            id="wd-lab6-fetch-todos"
            className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
            onClick={() => run(() => load(false))}
          >
            Find all
          </button>
          <button
            type="button"
            id="wd-lab6-fetch-completed"
            className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
            onClick={() => run(() => load(true))}
          >
            Find completed
          </button>
          <button
            type="button"
            id="wd-lab6-create-todo"
            className="rounded bg-green-600 px-3 py-1.5 text-sm text-white"
            disabled={!title.trim()}
            onClick={() => run(create)}
          >
            Create
          </button>
        </div>
        <input
          id="wd-lab6-todo-title"
          aria-label="Todo title"
          className="mb-2 rounded border border-neutral-300 px-2 py-1"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <p
          id="wd-lab6-todo-message"
          className="break-all text-sm text-neutral-600"
          role="status"
        >
          {message}
        </p>
        <ul className="m-0 list-none p-0">
          {todos.map((todo) => (
            <li
              key={todo._id}
              className="mb-1 flex flex-wrap items-center gap-2"
            >
              <label>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => run(() => toggle(todo))}
                />{" "}
                {todo.title}
              </label>
              <button
                type="button"
                className="rounded border px-2 py-1 text-sm"
                onClick={() => run(() => lookup(todo._id))}
              >
                By id
              </button>
              <button
                type="button"
                className="rounded bg-red-600 px-2 py-1 text-sm text-white"
                onClick={() => run(() => remove(todo._id))}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </fieldset>
      <hr />
    </section>
  );
}
