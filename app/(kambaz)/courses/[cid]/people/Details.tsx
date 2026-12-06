"use client";

import { useEffect, useState } from "react";
import { FaCheck, FaUserCircle } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import { IoCloseSharp } from "react-icons/io5";
import * as client from "../../../account/client";
import type { User } from "../../../account/users/page";

export default function PeopleDetails({
  uid,
  onClose,
}: {
  uid: string | null;
  onClose: () => void;
}) {
  const [user, setUser] = useState<Partial<User>>({});
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(false);

  const fetchUser = async () => {
    if (!uid) return;
    const next = await client.findUserById(uid);
    setUser(next ?? {});
    setName(`${next?.firstName ?? ""} ${next?.lastName ?? ""}`.trim());
  };
  useEffect(() => { if (uid) void fetchUser(); }, [uid]);
  if (!uid) return null;

  const saveUser = async () => {
    const [firstName, ...rest] = name.trim().split(" ");
    const lastName = rest.join(" ") || "";
    const updatedUser = { ...user, firstName, lastName, _id: uid };
    await client.updateUser(updatedUser);
    setUser(updatedUser);
    setEditing(false);
    onClose();
  };

  const removeUser = async () => {
    await client.deleteUser(uid);
    onClose();
  };

  return (
    <div className="wd-people-details fixed top-0 bottom-0 end-0 z-50 w-80 overflow-y-auto bg-white p-4 shadow-lg">
      <button onClick={onClose} type="button" className="float-end">
        <IoCloseSharp className="text-2xl" />
      </button>
      <div className="mt-2 text-center">
        <FaUserCircle className="me-2 inline text-8xl text-neutral-400" />
      </div>
      <hr />
      <div className="text-lg text-red-600">
        {!editing && (
          <FaPencil onClick={() => setEditing(true)} className="float-end mt-1 cursor-pointer" />
        )}
        {editing && (
          <FaCheck onClick={() => void saveUser()} className="float-end mt-1 cursor-pointer" />
        )}
        {!editing && (
          <div onClick={() => setEditing(true)} className="wd-name cursor-pointer">
            {user.firstName} {user.lastName}
          </div>
        )}
        {editing && (
          <input onChange={(e) => setName(e.target.value)} defaultValue={`${user.firstName ?? ""} ${user.lastName ?? ""}`.trim()} className="wd-edit-name w-3/4 rounded border border-neutral-300 px-2 py-1"
            onKeyDown={(e) => {
              if (e.key === "Enter") void saveUser();
            }}
          />
        )}
      </div>
      <b>Roles:</b> <span className="wd-roles">{user.role}</span>
      <br />
      <b>Login ID:</b> <span className="wd-login-id">{user.loginId}</span>
      <br />
      <b>Section:</b> <span className="wd-section">{user.section}</span>
      <br />
      <b>Total Activity:</b> <span className="wd-total-activity">{user.totalActivity}</span>
      <br />
      <b>Email:</b> <span className="wd-email">{user.email}</span>
      {editing && (
        <>
          <input type="email" value={user.email ?? ""} onChange={(e) => setUser({ ...user, email: e.target.value })} className="wd-edit-email mb-1 w-full rounded border border-neutral-300 px-2 py-1" />
          <select value={user.role ?? ""} onChange={(e) => setUser({ ...user, role: e.target.value })} className="wd-edit-role w-full rounded border border-neutral-300 px-2 py-1">
            <option value="STUDENT">Students</option>
            <option value="TA">Assistants</option>
            <option value="FACULTY">Faculty</option>
            <option value="ADMIN">Administrators</option>
          </select>
        </>
      )}
      <hr />
      <button onClick={() => void removeUser()} type="button" className="wd-delete float-end ms-2 rounded bg-red-600 px-3 py-1.5 text-sm text-white">
        Delete
      </button>
      <button onClick={onClose} type="button" className="wd-cancel float-end rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm">
        Cancel
      </button>
    </div>
  );
}
