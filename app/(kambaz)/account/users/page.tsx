"use client";

import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import PeopleTable from "../../courses/[cid]/people/Table";
import { useAccountContext, type User } from "../AccountContext";
import * as client from "../client";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const { currentUser } = useAccountContext();
  const isAdmin = currentUser?.role === "ADMIN";

  const fetchUsers = async () => {
    try {
      const next = role
        ? await client.findUsersByRole(role)
        : name
          ? await client.findUsersByPartialName(name)
          : await client.findAllUsers();
      setUsers(next);
      setError("");
    } catch {
      setError("Unable to load users.");
    }
  };

  useEffect(() => {
    if (!isAdmin) return;
    let active = true;
    const load = async () => {
      try {
        const next = role
          ? await client.findUsersByRole(role)
          : name
            ? await client.findUsersByPartialName(name)
            : await client.findAllUsers();
        if (active) {
          setUsers(next);
          setError("");
        }
      } catch {
        if (active) setError("Unable to load users.");
      }
    };
    void load();
    return () => { active = false; };
  }, [isAdmin, role, name]);

  const createUser = async () => {
    try {
      await client.createUser({
        firstName: "New",
        lastName: `User ${users.length + 1}`,
        username: `newuser${Date.now()}`,
        password: "password123",
        section: "S101",
        role: "STUDENT",
      });
      setRole("");
      setName("");
      setUsers(await client.findAllUsers());
      setError("");
    } catch {
      setError("Unable to create user.");
    }
  };

  if (!isAdmin) return <p>Sign in as an administrator to manage users.</p>;

  return (
    <div id="wd-account-users">
      <button onClick={() => void createUser()} type="button" className="wd-add-people float-end rounded bg-red-600 px-3 py-1.5 text-sm text-white">
        <FaPlus className="me-2 inline" /> Users
      </button>
      <h3>Users</h3>
      {error && <p role="alert">{error}</p>}
      <input
        value={name}
        onChange={(event) => { setName(event.target.value); setRole(""); }}
        placeholder="Search people"
        aria-label="Search people"
        className="wd-filter-by-name me-2 mb-2 w-1/4 rounded border border-neutral-300 px-2 py-1"
      />
      <select
        value={role}
        onChange={(event) => { setRole(event.target.value); setName(""); }}
        aria-label="Filter users by role"
        className="wd-select-role mb-2 w-1/4 rounded border border-neutral-300 px-2 py-1"
      >
        <option value="">All Roles</option>
        <option value="STUDENT">Students</option>
        <option value="TA">Assistants</option>
        <option value="FACULTY">Faculty</option>
        <option value="ADMIN">Administrators</option>
        <option value="USER">Users</option>
      </select>
      <PeopleTable users={users} fetchUsers={() => void fetchUsers()} />
    </div>
  );
}
