"use client";

import { useState } from "react";
import { button, input } from "./styles";

export default function Calculator() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState<number | string>("");
  const url = "/api/lab5/calculator?" + new URLSearchParams({ a, b, operation });
  const calculate = async () => {
    const response = await fetch(url);
    const data = await response.json();
    setResult(data.result ?? data.error);
  };
  return (
    <section className="space-y-2">
      <h3>Calculator (Next.js Web API)</h3>
      <div>
        <label htmlFor="a-input" className="mr-2">A:</label>
        <input id="a-input" type="number" className={input} placeholder="A" value={a} onChange={(e) => setA(e.target.value)} />
      </div>
      <div>
        <label htmlFor="b-input" className="mr-2">B:</label>
        <input id="b-input" type="number" className={input} placeholder="B" value={b} onChange={(e) => setB(e.target.value)} />
      </div>
      <div>
        <label htmlFor="operation-select" className="mr-2">Operation:</label>
        <select id="operation-select" className={input} value={operation} onChange={(e) => setOperation(e.target.value)}>
          <option value="add">+</option>
          <option value="subtract">-</option>
          <option value="multiply">×</option>
          <option value="divide">÷</option>
        </select>
      </div>
      <button type="button" className={button + " disabled:opacity-50"} disabled={!a || !b} onClick={calculate}>Calculate</button>
      {result !== "" && <p>Result: <output>{result}</output></p>}
    </section>
  );
}
