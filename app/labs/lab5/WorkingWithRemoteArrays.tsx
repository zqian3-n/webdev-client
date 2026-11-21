"use client";

import { useState } from "react";
import { button, input } from "./styles";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

const API = HTTP_SERVER + "/lab5/todos";

export default function WorkingWithRemoteArrays() {
  const [todo, setTodo] = useState({ id: "1", title: "NodeJS Assignment", completed: false, description: "Create a NodeJS server with ExpressJS" });
  const url = API + "/" + todo.id;

  return (
    <section className="space-y-2">
      <h3>Working with Arrays</h3>
      <h4>Retrieving Arrays</h4>
      <div className="flex flex-wrap items-center gap-2">
        <a id="wd-retrieve-todos" className={button} href={API}>Get Todos</a>
      </div>
      <h4>Retrieving an Item from an Array by ID</h4>
      <div className="flex flex-wrap items-center gap-2">
        <a id="wd-retrieve-todo-by-id" className={button} href={url}>Get Todo by ID</a>
        <input id="wd-todo-id" aria-label="Todo id" className={input} type="number" value={todo.id} onChange={(e) => setTodo({ ...todo, id: e.target.value })} />
      </div>
      <h4>Filtering Array Items</h4>
      <div className="flex flex-wrap items-center gap-2">
        <a id="wd-retrieve-completed-todos" className={button} href={API + "?completed=true"}>Get Completed Todos</a>
      </div>
      <h4>Creating new Items in an Array</h4>
      <div className="flex flex-wrap items-center gap-2">
        <a id="wd-create-todo" className={button} href={API + "/create"}>Create Todo</a>
      </div>
      <h4>Removing from an Array</h4>
      <div className="flex flex-wrap items-center gap-2">
        <a id="wd-remove-todo" className={button} href={url + "/delete"}>Remove Todo with ID = {todo.id}</a>
      </div>
      <h4>Updating an Item in an Array</h4>
      <div className="flex flex-wrap items-center gap-2">
        <a id="wd-update-todo-title" className={button} href={url + "/title/" + encodeURIComponent(todo.title)}>Update Todo</a>
        <input id="wd-todo-title" aria-label="Todo title" className={input} type="text" value={todo.title} onChange={(e) => setTodo({ ...todo, title: e.target.value })} />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <a id="wd-update-todo-completed" className={button} href={url + "/completed/" + encodeURIComponent(todo.completed)}>Complete Todo ID = {todo.id}</a>
        <input id="wd-todo-completed" aria-label="Todo completed" className={input} type="checkbox" checked={todo.completed} onChange={(e) => setTodo({ ...todo, completed: e.target.checked })} />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <a id="wd-update-todo-description" className={button} href={url + "/description/" + encodeURIComponent(todo.description)}>Describe Todo ID = {todo.id}</a>
        <input id="wd-todo-description" aria-label="Todo description" className={input} type="text" value={todo.description} onChange={(e) => setTodo({ ...todo, description: e.target.value })} />
      </div>
    </section>
  );
}
