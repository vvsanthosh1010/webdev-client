"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import * as client from "../../../client";
import * as accountClient from "../../../../account/client";
import PeopleTable from "../Table";
import type { User } from "../../../../account/users/page";

export default function PeopleTablePage() {
  const params = useParams<{ cid: string }>();
  const cid = params.cid ?? "RS101";
  const [users, setUsers] = useState<User[]>([]);
  const [person, setPerson] = useState({ firstName: "", lastName: "", role: "STUDENT" });

  const fetchUsers = async () => {
    const enrolled = await client.findUsersForCourse(cid);
    setUsers(enrolled);
  };

  useEffect(() => {
    void fetchUsers();
  }, [cid]);

  const addPerson = async () => {
    if (person.firstName.trim() === "" || person.lastName.trim() === "") return;
    const newUser = await accountClient.createUser({
      ...person,
      username: `${person.firstName}.${person.lastName}.${Date.now()}`.toLowerCase(),
      password: "password123",
    });
    await client.enrollIntoCourse(newUser._id, cid);
    setPerson({ firstName: "", lastName: "", role: "STUDENT" });
    await fetchUsers();
  };

  const unenroll = async (userId: string) => {
    await client.unenrollFromCourse(userId, cid);
    await fetchUsers();
  };

  return (
    <div>
      <div id="wd-people-form" className="mb-3 flex flex-wrap items-center gap-2">
        <input
          placeholder="First name"
          id="wd-people-first-name"
          className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
          value={person.firstName}
          onChange={(e) => setPerson({ ...person, firstName: e.target.value })}
        />
        <input
          placeholder="Last name"
          id="wd-people-last-name"
          className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
          value={person.lastName}
          onChange={(e) => setPerson({ ...person, lastName: e.target.value })}
        />
        <select
          id="wd-people-role"
          className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
          value={person.role}
          onChange={(e) => setPerson({ ...person, role: e.target.value })}
        >
          <option value="STUDENT">Student</option>
          <option value="TA">TA</option>
          <option value="FACULTY">Faculty</option>
        </select>
        <button
          type="button"
          id="wd-add-person-click"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          onClick={addPerson}
        >
          Add Person
        </button>
      </div>
      <PeopleTable users={users} fetchUsers={fetchUsers} onUnenroll={unenroll} />
    </div>
  );
}
