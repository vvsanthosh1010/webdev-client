"use client";

import { useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import type { User } from "../../../account/users/page";
import PeopleDetails from "./Details";

export default function PeopleTable({
  users = [],
  fetchUsers,
  onUnenroll,
}: {
  users?: User[];
  fetchUsers?: () => void;
  onUnenroll?: (userId: string) => void;
}) {
  const [showDetails, setShowDetails] = useState(false);
  const [showUserId, setShowUserId] = useState<string | null>(null);

  return (
    <div id="wd-people-table" className="clear-both overflow-x-auto">
      {showDetails && (
        <PeopleDetails uid={showUserId} onClose={() => {
            setShowDetails(false);
            fetchUsers?.();
          }} />
      )}
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Login ID</th>
            <th className="p-2">Section</th>
            <th className="p-2">Role</th>
            <th className="p-2">Last Activity</th>
            <th className="p-2">Total Activity</th>
            {onUnenroll && <th className="p-2"></th>}
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td className="wd-full-name p-2 text-nowrap">
                <span onClick={() => {
                    setShowDetails(true);
                    setShowUserId(user._id);
                  }} className="cursor-pointer text-red-600 hover:underline">
                  <FaUserCircle className="me-2 inline text-2xl text-neutral-400" />
                  <span className="wd-first-name">{user.firstName}</span>{" "}
                  <span className="wd-last-name">{user.lastName}</span>
                </span>
              </td>
              <td className="wd-login-id p-2">{user.loginId}</td>
              <td className="wd-section p-2">{user.section}</td>
              <td className="wd-role p-2">{user.role}</td>
              <td className="wd-last-activity p-2">{user.lastActivity}</td>
              <td className="wd-total-activity p-2">{user.totalActivity}</td>
              {onUnenroll && (
                <td className="p-2">
                  <button
                    type="button"
                    className="wd-unenroll-person-click rounded bg-red-600 px-2 py-0.5 text-sm text-white"
                    onClick={() => onUnenroll(user._id)}
                  >
                    Unenroll
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
