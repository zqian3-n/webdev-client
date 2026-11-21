"use client";

import { useState } from "react";
import { button, input } from "./styles";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

const ASSIGNMENT_API_URL = HTTP_SERVER + "/lab5/assignment";
const MODULE_API_URL = HTTP_SERVER + "/lab5/module";

export default function WorkingWithRemoteObjects() {
  const [assignment, setAssignment] = useState({
  id: 1, title: "NodeJS Assignment",
  description: "Create a NodeJS server with ExpressJS",
  due: "2021-10-10", completed: false, score: 0,
});
  const [module, setModule] = useState({ name: "Introduction to Node.js", description: "Learn Express HTTP routes" });

  return (
    <section className="space-y-2">
      <h3>Working With Objects</h3>
      <h4>Retrieving Objects</h4>
      <div className="flex flex-wrap items-center gap-2">
        <a id="wd-retrieve-assignments" className={button} href={ASSIGNMENT_API_URL}>Get Assignment</a>
      </div>
      <h4>Retrieving Properties</h4>
      <div className="flex flex-wrap items-center gap-2">
        <a id="wd-retrieve-assignment-title" className={button} href={ASSIGNMENT_API_URL + "/title"}>Get Title</a>
      </div>
      <h4>Modifying Properties</h4>
      <div className="flex flex-wrap items-center gap-2">
        <a id="wd-update-assignment-title" className={button} href={ASSIGNMENT_API_URL + "/title/" + encodeURIComponent(assignment.title)}>Update Title</a>
        <input id="wd-assignment-title" aria-label="Assignment title" className={input} type="text" value={assignment.title} onChange={(e) => setAssignment({ ...assignment, title: e.target.value })} />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <a id="wd-update-assignment-score" className={button} href={ASSIGNMENT_API_URL + "/score/" + encodeURIComponent(assignment.score)}>Update Score</a>
        <input id="wd-assignment-score" aria-label="Assignment score" className={input} type="number" value={assignment.score} onChange={(e) => setAssignment({ ...assignment, score: Number(e.target.value) })} />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <a id="wd-update-assignment-completed" className={button} href={ASSIGNMENT_API_URL + "/completed/" + encodeURIComponent(assignment.completed)}>Update Completed</a>
        <input id="wd-assignment-completed" aria-label="Assignment completed" className={input} type="checkbox" checked={assignment.completed} onChange={(e) => setAssignment({ ...assignment, completed: e.target.checked })} />
      </div>
      <h4>Module (On Your Own)</h4>
      <div className="flex flex-wrap items-center gap-2">
        <a id="wd-retrieve-module" className={button} href={MODULE_API_URL}>Get Module</a>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <a id="wd-retrieve-module-name" className={button} href={MODULE_API_URL + "/name"}>Get Module Name</a>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <a id="wd-update-module-name" className={button} href={MODULE_API_URL + "/name/" + encodeURIComponent(module.name)}>Update Module Name</a>
        <input id="wd-module-name" aria-label="Module name" className={input} type="text" value={module.name} onChange={(e) => setModule({ ...module, name: e.target.value })} />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <a id="wd-update-module-description" className={button} href={MODULE_API_URL + "/description/" + encodeURIComponent(module.description)}>Update Module Description</a>
        <input id="wd-module-description" aria-label="Module description" className={input} type="text" value={module.description} onChange={(e) => setModule({ ...module, description: e.target.value })} />
      </div>
    </section>
  );
}
