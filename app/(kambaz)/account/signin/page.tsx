"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as client from "../client";
import { useAccountContext } from "../AccountContext";

export default function Signin() {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const { setCurrentUser } = useAccountContext();
  const router = useRouter();
  const [error, setError] = useState("");

  const signin = async () => {
    try {
      const user = await client.signin(credentials);
      setCurrentUser(user);
      router.push("/dashboard");
    } catch {
      setError("Unable to sign in. Check your username and password.");
    }
  };

  return (
    <div id="wd-signin-screen" className="max-w-sm">
      <h3 className="mb-3 text-2xl font-semibold">Sign in</h3>
      {error && <p role="alert">{error}</p>}
      <input
        className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
        placeholder="username"
        id="wd-username"
        value={credentials.username}
        onChange={(e) =>
          setCredentials({ ...credentials, username: e.target.value })
        }
      />
      <input
        className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
        placeholder="password"
        type="password"
        id="wd-password"
        value={credentials.password}
        onChange={(e) =>
          setCredentials({ ...credentials, password: e.target.value })
        }
      />
      <button className="mb-2 block w-full rounded bg-blue-600 px-3 py-2 text-white" type="button" onClick={signin} id="wd-signin-btn">
        Sign in
      </button>
      <Link href="/account/signup" id="wd-signup-link">
        Sign up
      </Link>
    </div>
  );
}
