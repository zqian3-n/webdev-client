"use client";

import { useEffect, useState } from "react";
import { button, input } from "./styles";
import * as client from "./client";
import axios from "axios";
import { FaPencilAlt, FaPlusCircle, FaTimes } from "react-icons/fa";

type Todo = { id: number; title: string; completed: boolean; editing?: boolean };

export default function WorkingWithRemoteArraysAsync() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  function showError(error: unknown) {
    setErrorMessage(axios.isAxiosError(error) ? error.response?.data?.message ?? error.message : "Unable to update todos.");
  }
  useEffect(() => {
    client.fetchTodos().then(setTodos).catch(showError);
  }, []);

  const createNewTodo = async () => setTodos(await client.createNewTodo());
  const removeTodo = async (todo: Todo) => setTodos(await client.removeTodo(todo));
  const postNewTodo = async () => {
    const newTodo = await client.postNewTodo({ title: "New Posted Todo", completed: false });
    setTodos((items) => [...items, newTodo]);
  };
  const deleteTodo = async (todo: Todo) => {
    try {
      await client.deleteTodo(todo);
      setTodos((items) => items.filter((t) => t.id !== todo.id));
      setErrorMessage(null);
    } catch (error) {
      showError(error);
    }
  };
  const editTodo = (todo: Todo) => {
    setTodos((items) => items.map((t) => (t.id === todo.id ? { ...todo, editing: true } : t)));
  };
  const updateTodo = async (todo: Todo) => {
    const saved = { id: todo.id, title: todo.title, completed: todo.completed };
    await client.updateTodo(saved);
    setTodos((items) => items.map((t) => (t.id === todo.id ? saved : t)));
  };
  return (
    <section className="space-y-2">
      <h3>Working with Arrays Asynchronously</h3>
      <h4 className="flex items-center gap-3">
        Todos
        <button className="inline-flex border-0 bg-transparent p-0" aria-label="Create todo using GET" type="button" onClick={() => createNewTodo().catch(showError)}>
          <FaPlusCircle className="text-green-600" />
        </button>
        <button className="inline-flex border-0 bg-transparent p-0" id="wd-post-todo" aria-label="Create todo using POST" type="button" onClick={() => postNewTodo().catch(showError)}>
          <FaPlusCircle className="text-blue-600" />
        </button>
      </h4>
      {errorMessage && (
        <p role="alert" id="wd-todo-error-message" className="rounded bg-red-100 px-3 py-2 text-red-800">
          {errorMessage}
        </p>
      )}
      <ul className="space-y-2">
        {todos.map((todo) => (
          <li key={todo.id} className="flex items-center gap-2">
            <input type="checkbox" aria-label={"Complete " + todo.title} checked={todo.completed}
              onChange={(e) => updateTodo({ ...todo, completed: e.target.checked }).catch(showError)} />
            {todo.editing ? (
              <input className={input} aria-label="Edit todo title" defaultValue={todo.title}
                onKeyDown={(e) => { if (e.key === "Enter") void updateTodo({ ...todo, title: e.currentTarget.value }).catch(showError); }} />
            ) : <span className={todo.completed ? "line-through" : ""}>{todo.title}</span>}
            <button className="inline-flex border-0 bg-transparent p-0" type="button" aria-label="Edit todo" onClick={() => editTodo(todo)}><FaPencilAlt className="text-blue-600" /></button>
            <button className="inline-flex border-0 bg-transparent p-0" type="button" aria-label="Delete todo" onClick={() => deleteTodo(todo)}><FaTimes className="text-red-600" /></button>
            <button className={button} type="button" onClick={() => removeTodo(todo).catch(showError)}>Remove (GET)</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
