"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { emptyUser, useAccountContext, type User } from "../../../../account/AccountContext";
import * as client from "../../../client";
import PeopleTable from "../Table";

export default function PeopleTablePage() {
  const { cid } = useParams<{ cid: string }>();
  const { currentUser } = useAccountContext();
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [person, setPerson] = useState<User>(emptyUser);
  const canAdd = currentUser?.role === "FACULTY" || currentUser?.role === "ADMIN";
  const fetchUsers = async () => {
    try {
      setUsers(await client.findUsersForCourse(cid));
      setError("");
    } catch {
      setError("Unable to load people.");
    }
  };
  useEffect(() => {
    let active = true;
    client.findUsersForCourse(cid).then((next) => {
      if (active) { setUsers(next); setError(""); }
    }).catch(() => { if (active) setError("Unable to load people."); });
    return () => { active = false; };
  }, [cid]);
  const addPerson = async () => {
    if (!canAdd || !person.firstName.trim() || !person.lastName.trim()) return;
    try {
      await client.createUserForCourse(cid, {
        ...person,
        username: person.loginId.trim() || `${person.firstName}.${person.lastName}.${Date.now()}`,
        password: "password123",
      });
      await fetchUsers();
      setPerson(emptyUser);
      setShowForm(false);
    } catch {
      setError("Unable to add this person.");
    }
  };
  return (
    <div>
      {error && <p role="alert">{error}</p>}
      {canAdd && <button type="button" id="wd-add-people" className="mb-3 rounded bg-blue-600 px-3 py-2 text-white"
        onClick={() => setShowForm(!showForm)}>Add People</button>}
      {showForm && canAdd && (
        <div className="mb-4 flex flex-wrap items-center gap-2" id="wd-people-form">
          <input placeholder="First Name" value={person.firstName}
            className="rounded border p-2"
            onChange={(e) => setPerson({ ...person, firstName: e.target.value })} />
          <input placeholder="Last Name" value={person.lastName}
            className="rounded border p-2"
            onChange={(e) => setPerson({ ...person, lastName: e.target.value })} />
          <input placeholder="Login ID" value={person.loginId}
            className="rounded border p-2"
            onChange={(e) => setPerson({ ...person, loginId: e.target.value })} />
          <input placeholder="Section" value={person.section}
            className="rounded border p-2"
            onChange={(e) => setPerson({ ...person, section: e.target.value })} />
          <select value={person.role} className="rounded border p-2"
            onChange={(e) => setPerson({ ...person, role: e.target.value })}>
            <option value="STUDENT">Student</option><option value="TA">TA</option>
            {currentUser?.role === "ADMIN" && <option value="FACULTY">Faculty</option>}
            {currentUser?.role === "ADMIN" && <option value="ADMIN">Admin</option>}
          </select>
          <button type="button" onClick={addPerson} className="rounded bg-blue-600 px-3 py-2 text-white">Add</button>
          <button type="button" onClick={() => setShowForm(false)} className="rounded border px-3 py-2">Cancel</button>
        </div>
      )}
      <PeopleTable users={users} fetchUsers={() => void fetchUsers()} />
    </div>
  );
}
