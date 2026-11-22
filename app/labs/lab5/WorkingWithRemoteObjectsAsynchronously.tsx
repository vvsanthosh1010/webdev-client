"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

type Assignment = {
  id?: number;
  title?: string;
  description?: string;
  due?: string;
  completed?: boolean;
  score?: number;
};

export default function WorkingWithRemoteObjectsAsynchronously() {
  const [assignment, setAssignment] = useState<Assignment>({});
  const fetchAssignment = async () => {
    setAssignment(await client.fetchAssignment());
  };
  const updateTitle = async () => {
    setAssignment(await client.updateTitle(assignment.title ?? ""));
  };
  useEffect(() => { fetchAssignment(); }, []);
  return (
    <div id="wd-asynchronous-objects">
      <h3>Working with Objects Asynchronously</h3>
      <h4>Assignment</h4>
      <input id="wd-async-assignment-title" value={assignment.title ?? ""}
        className="mb-2 block w-full rounded border border-neutral-300 px-2 py-1"
        onChange={(e) => setAssignment({ ...assignment, title: e.target.value })} />
      <textarea id="wd-async-assignment-description" value={assignment.description ?? ""}
        className="mb-2 block w-full rounded border border-neutral-300 px-2 py-1"
        onChange={(e) => setAssignment({ ...assignment, description: e.target.value })} />
      <input id="wd-async-assignment-due" type="date" value={assignment.due ?? ""}
        className="mb-2 block rounded border border-neutral-300 px-2 py-1"
        onChange={(e) => setAssignment({ ...assignment, due: e.target.value })} />
      <div className="mb-2">
        <input id="wd-async-assignment-completed" type="checkbox"
          checked={assignment.completed ?? false}
          onChange={(e) => setAssignment({ ...assignment, completed: e.target.checked })} />
        <label htmlFor="wd-async-assignment-completed"> Completed</label>
      </div>
      <button type="button" id="wd-async-update-assignment-title" onClick={updateTitle}
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white">
        Update Title
      </button>
      <pre>{JSON.stringify(assignment, null, 2)}</pre>
      <hr />
    </div>
  );
}
