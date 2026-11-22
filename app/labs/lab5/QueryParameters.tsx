"use client";
import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function QueryParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  return (
    <div id="wd-query-parameters">
      <h3>Query Parameters</h3>
      <input id="wd-query-parameter-a" type="number" value={a}
        onChange={(e) => setA(e.target.value)}
        className="me-2 rounded border border-neutral-300 px-2 py-1" />
      <input id="wd-query-parameter-b" type="number" value={b}
        onChange={(e) => setB(e.target.value)}
        className="rounded border border-neutral-300 px-2 py-1" />
      <div className="mt-2 flex flex-wrap gap-2">
        <a id="wd-query-parameter-add"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          href={`${HTTP_SERVER}/lab5/calculator?operation=add&a=${a}&b=${b}`}>
          Add {a} + {b}
        </a>
        <a id="wd-query-parameter-subtract"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          href={`${HTTP_SERVER}/lab5/calculator?operation=subtract&a=${a}&b=${b}`}>
          Subtract {a} - {b}
        </a>
        <a id="wd-query-parameter-multiply"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          href={`${HTTP_SERVER}/lab5/calculator?operation=multiply&a=${a}&b=${b}`}>
          Multiply {a} &times; {b}
        </a>
        <a id="wd-query-parameter-divide"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          href={`${HTTP_SERVER}/lab5/calculator?operation=divide&a=${a}&b=${b}`}>
          Divide {a} &divide; {b}
        </a>
      </div>
      <hr />
    </div>
  );
}
