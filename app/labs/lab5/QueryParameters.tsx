"use client";

import { useState } from "react";
import { button, input } from "./styles";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const operations = [["add", "Add", "+"], ["subtract", "Subtract", "-"], ["multiply", "Multiply", "×"], ["divide", "Divide", "÷"]];

export default function QueryParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  return (
    <section className="space-y-2">
      <h4>Query Parameters</h4>
      <div className="flex flex-wrap gap-2">
        <input className={input} type="number" aria-label="First number" value={a} onChange={(e) => setA(e.target.value)} />
        <input className={input} type="number" aria-label="Second number" value={b} onChange={(e) => setB(e.target.value)} />
      </div>
      <div className="flex flex-wrap gap-2">
        {operations.map(([operation, label, symbol]) => (
          <a key={operation} id={"wd-query-parameter-" + operation} className={button} href={HTTP_SERVER + "/lab5/calculator?" + new URLSearchParams({ operation, a, b })}>
            {label} {a} {symbol} {b}
          </a>
        ))}
      </div>
    </section>
  );
}
