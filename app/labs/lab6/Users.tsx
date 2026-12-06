"use client";
import { useEffect, useState } from "react";
import * as client from "../../(kambaz)/account/client";
import type { User } from "../../(kambaz)/account/users/page";

export default function Lab6Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      setUsers(await client.findAllUsers());
      setError("");
    } catch (e) {
      setError((e as Error).message);
    }
  };
  useEffect(() => {
    void fetchUsers();
  }, []);
  const filterUsersByRole = async (next: string) => {
    setRole(next);
    if (next) setUsers(await client.findUsersByRole(next));
    else await fetchUsers();
  };
  const filterUsersByName = async (next: string) => {
    setName(next);
    if (next) setUsers(await client.findUsersByPartialName(next));
    else await fetchUsers();
  };
  const createUser = async () => {
    const created = await client.createUser({
      firstName: "New",
      lastName: `User ${users.length + 1}`,
      username: `newuser${Date.now()}`,
      password: "password123",
      section: "S101",
      role: "STUDENT",
    });
    setUsers([...users, created]);
  };
  const openDetails = async (userId: string) => {
    const found = await client.findUserById(userId);
    setUser(found);
    setFullName(`${found.firstName ?? ""} ${found.lastName ?? ""}`.trim());
  };
  const saveUser = async () => {
    if (!user) return;
    const [firstName, ...rest] = fullName.trim().split(" ");
    const updatedUser = { ...user, firstName, lastName: rest.join(" ") };
    await client.updateUser(updatedUser);
    setUser(null);
    await fetchUsers();
  };
  const deleteUser = async () => {
    if (!user) return;
    await client.deleteUser(user._id);
    setUser(null);
    await fetchUsers();
  };
  return (
    <div id="wd-lab6-users">
      <h3>Users</h3>
      <div className="mb-2 flex flex-wrap gap-2">
        <button type="button" id="wd-add-people" onClick={() => void createUser()}
          className="rounded bg-red-600 px-3 py-1.5 text-sm text-white">+ Users</button>
        <input value={name} onChange={(e) => void filterUsersByName(e.target.value)} placeholder="Search people"
          className="wd-filter-by-name rounded border border-neutral-300 px-2 py-1" />
        <select value={role} onChange={(e) => void filterUsersByRole(e.target.value)}
          className="wd-select-role rounded border border-neutral-300 px-2 py-1">
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {user && (
        <div className="wd-people-details mb-2 rounded border border-neutral-300 p-2">
          <input value={fullName} onChange={(e) => setFullName(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") void saveUser(); }}
            className="wd-edit-name rounded border border-neutral-300 px-2 py-1" />{" "}
          <b>Role:</b> {user.role} <b>Username:</b> {user.username}{" "}
          <button type="button" onClick={() => void saveUser()}
            className="rounded bg-blue-600 px-2 py-0.5 text-xs text-white">Save</button>{" "}
          <button type="button" onClick={() => void deleteUser()}
            className="rounded bg-red-600 px-2 py-0.5 text-xs text-white">Delete</button>{" "}
          <button type="button" onClick={() => setUser(null)}
            className="rounded bg-neutral-200 px-2 py-0.5 text-xs">Close</button>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-300">
              <th className="p-2">Name</th>
              <th className="p-2">Role</th>
              <th className="p-2">Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="odd:bg-neutral-50">
                <td className="wd-full-name p-2">
                  <button type="button" onClick={() => void openDetails(u._id)} className="text-blue-700 underline">
                    <span className="wd-first-name">{u.firstName}</span>{" "}
                    <span className="wd-last-name">{u.lastName}</span>
                  </button>
                </td>
                <td className="wd-role p-2">{u.role}</td>
                <td className="p-2">{u.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <hr />
    </div>
  );
}
