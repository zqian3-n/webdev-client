"use client";

import { useEffect, useState } from "react";
import { button } from "./styles";
import * as client from "./client";

export default function HttpClient() {
  const [welcomeOnClick, setWelcomeOnClick] = useState("");
  const [welcomeOnLoad, setWelcomeOnLoad] = useState("");
  const fetchWelcomeOnClick = async () => {
    const message = await client.fetchWelcomeMessage();
    setWelcomeOnClick(message);
  };
  useEffect(() => {
    client.fetchWelcomeMessage().then(setWelcomeOnLoad).catch(() => setWelcomeOnLoad("Unable to reach the server."));
  }, []);
  return (
    <section className="space-y-2">
      <h3>HTTP Client</h3>
      <h4>Requesting on Click</h4>
      <button className={button} type="button" onClick={fetchWelcomeOnClick}>Fetch Welcome</button>
      <p>Response from server: <b>{welcomeOnClick}</b></p>
      <h4>Requesting on Load</h4>
      <p>Response from server: <b>{welcomeOnLoad}</b></p>
    </section>
  );
}
