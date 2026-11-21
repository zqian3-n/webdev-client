"use client";

import { useEffect, useState } from "react";
import { button, input } from "./styles";
import * as client from "./client";

export default function WorkingWithRemoteObjectsAsync() {
  const [assignment, setAssignment] = useState<{ title?: string; description?: string; due?: string; completed?: boolean }>({});
  const updateTitle = async () => {
    if (assignment.title) setAssignment(await client.updateTitle(assignment.title));
  };
  useEffect(() => {
    client.fetchAssignment().then(setAssignment).catch(() => {});
  }, []);
  return (
    <section className="space-y-2">
      <h3>Working with Objects Asynchronously</h3>
      <h4>Assignment</h4>
      <input id="wd-assignment-title-async" className={input + " mb-2 block w-full max-w-md"} aria-label="Remote assignment title" value={assignment.title ?? ""} onChange={(e) => setAssignment({ ...assignment, title: e.target.value })} />
      <textarea className={input + " mb-2 block w-full max-w-md"} aria-label="Remote assignment description" rows={3}
        value={assignment.description ?? ""} onChange={(e) => setAssignment({ ...assignment, description: e.target.value })} />
      <input type="date" className={input + " mb-2 block"} aria-label="Remote assignment due date"
        value={assignment.due ?? ""} onChange={(e) => setAssignment({ ...assignment, due: e.target.value })} />
      <label className="mb-2 flex items-center gap-2">
        <input type="checkbox" checked={assignment.completed ?? false} onChange={(e) => setAssignment({ ...assignment, completed: e.target.checked })} /> Completed
      </label>
      <button id="wd-update-assignment-title-async" className={button} type="button" onClick={updateTitle}>Update Title</button>
      <pre>{JSON.stringify(assignment, null, 2)}</pre>
    </section>
  );
}
