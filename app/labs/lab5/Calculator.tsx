"use client";
import { useState } from "react";

const SYMBOLS: Record<string, string> = {
  add: "+",
  subtract: "-",
  multiply: "×",
  divide: "÷",
};

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const calculate = async (op: string) => {
    const response = await fetch(
      `/api/lab5/calculator?a=${encodeURIComponent(a)}&b=${encodeURIComponent(b)}&operation=${op}`
    );
    const data = await response.json();
    if (!response.ok) {
      setResult("");
      setError(data.error);
      return;
    }
    setError("");
    setResult(`${data.a} ${SYMBOLS[data.operation]} ${data.b} = ${data.result}`);
  };
  return (
    <div id="wd-calculator-next-web-api">
      <h3>Calculator (Next.js Web API)</h3>
      <div className="mb-2">
        <label htmlFor="wd-calculator-a">A: </label>
        <input id="wd-calculator-a" type="number" value={a} placeholder="A"
          className="rounded border border-neutral-300 px-2 py-1"
          onChange={(e) => setA(e.target.value)} />
      </div>
      <div className="mb-2">
        <label htmlFor="wd-calculator-b">B: </label>
        <input id="wd-calculator-b" type="number" value={b} placeholder="B"
          className="rounded border border-neutral-300 px-2 py-1"
          onChange={(e) => setB(e.target.value)} />
      </div>
      <div className="mb-2">
        <label htmlFor="wd-calculator-operation">Operation: </label>
        <select id="wd-calculator-operation" value={operation}
          className="rounded border border-neutral-300 px-2 py-1"
          onChange={(e) => {
            setOperation(e.target.value);
            calculate(e.target.value);
          }}>
          <option value="add">+</option>
          <option value="subtract">-</option>
          <option value="multiply">×</option>
          <option value="divide">÷</option>
        </select>
      </div>
      <button type="button" id="wd-calculator-calculate" onClick={() => calculate(operation)}
        className="mb-2 rounded bg-blue-600 px-3 py-1.5 text-sm text-white">
        Calculate
      </button>
      {result && (
        <div>
          <input id="wd-calculator-result" value={result} readOnly
            className="rounded border border-neutral-300 px-2 py-1" />
        </div>
      )}
      {error && (
        <p id="wd-calculator-error" className="rounded bg-red-100 px-3 py-2 text-red-800">
          {error}
        </p>
      )}
      <hr />
    </div>
  );
}
