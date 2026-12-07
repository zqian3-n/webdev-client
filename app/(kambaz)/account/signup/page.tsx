"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as client from "../client";
import { useAccountContext } from "../AccountContext";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setCurrentUser } = useAccountContext();
  const router = useRouter();
  const [error, setError] = useState("");

  const signup = async () => {
    if (!username.trim() || !password) return;
    try {
      const user = await client.signup({ username, password });
      setCurrentUser(user);
      router.push("/account/profile");
    } catch {
      setError("Unable to sign up. Try a different username.");
    }
  };

  return (
    <div id="wd-signup-screen" className="max-w-sm">
      <h3 className="mb-3 text-2xl font-semibold">Sign up</h3>
      <p className="mb-3 text-sm">
        Use fictional profile details and a password you do not use elsewhere.
        Other visitors can edit or remove entries in the shared classroom directory.
      </p>
      {error && <p role="alert">{error}</p>}
      <input
        className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
        id="wd-username"
        placeholder="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
        id="wd-password"
        placeholder="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button className="mb-2 block w-full rounded bg-blue-600 px-3 py-2 text-white" type="button" onClick={signup} id="wd-signup-btn">
        Sign up
      </button>{" "}
      <Link href="/account/signin" id="wd-signin-link">
        Sign in
      </Link>
    </div>
  );
}
