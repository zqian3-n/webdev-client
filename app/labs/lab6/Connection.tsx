"use client";

import { useState } from "react";
import { LAB6_API, readStatus } from "./client";

export default function Connection() {
  const [status, setStatus] = useState("Click to read the connection status.");
  const checkConnection = async () => {
    try {
      setStatus(JSON.stringify(await readStatus(), null, 2));
    } catch {
      setStatus("Unable to reach the Node server.");
    }
  };
  return (
    <section id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <p>
        <a className="text-blue-700 underline" href={`${LAB6_API}/status`}>
          Server connection status
        </a>
      </p>
      <button
        type="button"
        id="wd-lab6-status"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={checkConnection}
      >
        Read connection status
      </button>
      <pre
        id="wd-lab6-status-output"
        aria-live="polite"
        className="mt-2 overflow-x-auto text-sm"
      >
        {status}
      </pre>
      <hr />
    </section>
  );
}
