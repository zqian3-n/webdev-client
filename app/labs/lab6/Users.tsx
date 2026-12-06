"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { User } from "../../(kambaz)/account/AccountContext";
import * as client from "../../(kambaz)/account/client";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [version, setVersion] = useState(0);
  const [selected, setSelected] = useState<User | null>(null);
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [viewerRole, setViewerRole] = useState<string | null>(null);
  const isAdmin = viewerRole === "ADMIN";

  useEffect(() => {
    let active = true;
    client.profile().then((user) => {
      if (active) setViewerRole(user?.role || "");
    }).catch(() => {
      if (active) setViewerRole("");
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    async function search() {
      try {
        let found: User[];
        if (role) found = await client.findUsersByRole(role);
        else if (name.trim())
          found = await client.findUsersByPartialName(name.trim());
        else found = await client.findAllUsers();
        if (active) {
          setUsers(found);
          setError("");
        }
      } catch {
        if (active) setError("Unable to load users.");
      }
    }
    void search();
    return () => {
      active = false;
    };
  }, [name, role, version]);

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError("");
    try {
      await action();
    } catch {
      setError("Unable to complete the user request.");
    } finally {
      setBusy(false);
    }
  }

  async function showDetails(id: string) {
    const user = await client.findUserById(id);
    setSelected(user);
    setFullName(`${user.firstName} ${user.lastName}`.trim());
    setEditing(false);
  }

  async function create() {
    await client.createUser({
      username: `newuser-${crypto.randomUUID()}`,
      password: crypto.randomUUID(),
      firstName: "New",
      lastName: `User ${users.length + 1}`,
      role: "STUDENT",
      section: "S101",
    });
    setRole("");
    setName("");
    setVersion((n) => n + 1);
  }

  async function save() {
    if (!selected || !fullName.trim()) return;
    const [firstName, ...lastNames] = fullName.trim().split(/\s+/);
    await client.updateUser({
      _id: selected._id,
      firstName,
      lastName: lastNames.join(" "),
    });
    setSelected(null);
    setVersion((n) => n + 1);
  }

  async function remove() {
    if (!selected) return;
    await client.deleteUser(selected._id);
    setSelected(null);
    setVersion((n) => n + 1);
  }

  return (
    <section id="wd-lab6-users">
      <h3>Users</h3>
      {viewerRole !== null && !isAdmin && (
        <p className="mb-2 text-sm">
          Only administrators can add, edit, or delete users.{" "}
          {!viewerRole && <Link className="text-blue-700 underline" href="/account/signin">Sign in</Link>}
        </p>
      )}
      <div className="mb-2 flex flex-wrap gap-2">
        {isAdmin && (
          <button
            type="button"
            id="wd-add-people"
            disabled={busy}
            className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
            onClick={() => run(create)}
          >
            + Users
          </button>
        )}
        <input
          className="wd-filter-by-name rounded border border-neutral-300 px-2 py-1"
          aria-label="Search people"
          placeholder="Search people"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setRole("");
          }}
        />
        <select
          className="wd-select-role rounded border border-neutral-300 px-2 py-1"
          aria-label="Filter by role"
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            setName("");
          }}
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
      </div>
      {error && (
        <p role="alert" className="text-red-800">
          {error}
        </p>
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
            {users.map((user) => (
              <tr key={user._id} className="odd:bg-neutral-50">
                <td className="p-2">
                  <button
                    type="button"
                    disabled={busy}
                    className="text-blue-700 underline"
                    onClick={() => run(() => showDetails(user._id))}
                  >
                    {[user.firstName, user.lastName]
                      .filter(Boolean)
                      .join(" ") || user.username}
                  </button>
                </td>
                <td className="p-2">{user.role}</td>
                <td className="p-2">{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selected && (
        <div
          className="wd-people-details my-2 rounded border border-neutral-300 p-3"
          role="region"
          aria-label="User details"
        >
          {editing ? (
            <input
              className="wd-edit-name rounded border px-2 py-1"
              aria-label="Full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          ) : (
            <strong className="wd-name">
              {[selected.firstName, selected.lastName]
                .filter(Boolean)
                .join(" ") || selected.username}
            </strong>
          )}
          <p>Roles: {selected.role}</p>
          <p>Login ID: {selected.loginId || selected.username}</p>
          <div className="flex gap-2">
            {isAdmin && editing && (
              <button
                type="button"
                disabled={busy || !fullName.trim()}
                className="wd-save rounded bg-blue-600 px-3 py-1 text-white"
                onClick={() => run(save)}
              >
                Save
              </button>
            )}
            {isAdmin && !editing && (
              <button
                type="button"
                disabled={busy}
                className="wd-edit rounded border px-3 py-1"
                onClick={() => setEditing(true)}
              >
                Edit
              </button>
            )}
            {isAdmin && (
              <button
                type="button"
                disabled={busy}
                className="wd-delete rounded bg-red-600 px-3 py-1 text-white"
                onClick={() => run(remove)}
              >
                Delete
              </button>
            )}
            <button
              type="button"
              disabled={busy}
              className="wd-cancel rounded border px-3 py-1"
              onClick={() => setSelected(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      <hr />
    </section>
  );
}
