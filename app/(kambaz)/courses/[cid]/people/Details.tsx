"use client";

import { useEffect, useState } from "react";
import { FaCheck, FaUserCircle } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import { IoCloseSharp } from "react-icons/io5";
import * as client from "../../../account/client";
import { useAccountContext, type User } from "../../../account/AccountContext";

export default function PeopleDetails({ uid, onClose }: { uid: string | null; onClose: () => void }) {
  const [user, setUser] = useState<Partial<User>>({});
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const { currentUser, setCurrentUser } = useAccountContext();
  const canManage = currentUser?.role === "ADMIN";
  const canEdit = canManage || currentUser?._id === uid;

  useEffect(() => {
    if (!uid) return;
    let active = true;
    const fetchUser = async () => {
      try {
        const next = await client.findUserById(uid);
        if (!active) return;
        setUser(next);
        setName(`${next.firstName ?? ""} ${next.lastName ?? ""}`.trim());
        setError("");
      } catch {
        if (active) setError("Unable to load user.");
      }
    };
    void fetchUser();
    return () => { active = false; };
  }, [uid]);

  if (!uid) return null;

  const saveUser = async () => {
    if (!canEdit) return;
    const [firstName, ...rest] = name.trim().split(/\s+/);
    const updatedUser = { ...user, firstName, lastName: rest.join(" "), _id: uid };
    try {
      const saved = await client.updateUser(updatedUser);
      setUser(saved);
      if (currentUser?._id === uid) setCurrentUser(saved);
      setEditing(false);
      onClose();
    } catch {
      setError("Unable to save user.");
    }
  };

  const removeUser = async () => {
    if (!canManage) return;
    try {
      await client.deleteUser(uid);
      if (currentUser?._id === uid) setCurrentUser(null);
      onClose();
    } catch {
      setError("Unable to delete user.");
    }
  };

  return (
    <div role="dialog" aria-label="People details" className="wd-people-details fixed top-0 end-0 bottom-0 z-20 w-full max-w-sm overflow-y-auto bg-white p-4 shadow">
      <button onClick={onClose} type="button" aria-label="Close details" className="wd-close-details absolute end-2 top-2">
        <IoCloseSharp className="text-3xl" />
      </button>
      <div className="mt-2 text-center">
        <FaUserCircle className="me-2 text-4xl text-neutral-500" />
      </div>
      <hr />
      {error && <p role="alert">{error}</p>}
      <div className="text-lg text-red-700">
        {!editing && canEdit && (
          <FaPencil onClick={() => setEditing(true)} aria-label="Edit name" role="button" tabIndex={0} onKeyDown={(event) => { if (event.key === "Enter") setEditing(true); }} className="wd-edit float-end mt-2 cursor-pointer text-base" />
        )}
        {editing && (
          <FaCheck onClick={() => void saveUser()} aria-label="Save name" role="button" tabIndex={0} onKeyDown={(event) => { if (event.key === "Enter") void saveUser(); }} className="wd-save float-end me-2 mt-2 cursor-pointer text-base" />
        )}
        {!editing && <div onClick={() => { if (canEdit) setEditing(true); }} className="wd-name">{user.firstName} {user.lastName}</div>}
        {editing && (
          <input aria-label="Full name" value={name} onChange={(event) => setName(event.target.value)} className="wd-edit-name w-1/2 rounded border border-neutral-300 px-2 py-1" onKeyDown={(event) => { if (event.key === "Enter") void saveUser(); }} />
        )}
      </div>
      <b>Roles:</b> <span className="wd-roles">{user.role}</span><br />
      <b>Login ID:</b> <span className="wd-login-id">{user.loginId}</span><br />
      <b>Section:</b> <span className="wd-section">{user.section}</span><br />
      <b>Total Activity:</b> <span className="wd-total-activity">{user.totalActivity}</span>
      <hr />
      <label className="mb-2 block">Email
        <input type="email" readOnly={!canEdit} value={user.email ?? ""} onChange={(event) => setUser({ ...user, email: event.target.value })} className="wd-email mt-1 block w-full rounded border border-neutral-300 px-2 py-1" />
      </label>
      <label className="mb-3 block">Role
        <select disabled={!canManage} value={user.role ?? "USER"} onChange={(event) => setUser({ ...user, role: event.target.value })} className="wd-select-role mt-1 block w-full rounded border border-neutral-300 px-2 py-1">
          <option value="STUDENT">STUDENT</option><option value="TA">TA</option><option value="FACULTY">FACULTY</option><option value="ADMIN">ADMIN</option><option value="USER">USER</option>
        </select>
      </label>
      {canManage && <button onClick={() => void removeUser()} type="button" className="wd-delete float-end rounded bg-red-600 px-3 py-1 text-sm text-white">Delete</button>}
      <button onClick={onClose} type="button" className="wd-cancel float-end me-2 rounded bg-neutral-200 px-3 py-1 text-sm">Cancel</button>
      {canEdit && <button onClick={() => void saveUser()} type="button" className="wd-save float-end me-2 rounded bg-blue-600 px-3 py-1 text-sm text-white">Save</button>}
    </div>
  );
}
