"use client";

import { useEffect, useState } from "react";
import * as client from "./client";

export default function HelloRoute() {
  const [hello, setHello] = useState<{ message?: string }>({});
  useEffect(() => {
    client.fetchHello().then(setHello);
  }, []);
  return (
    <section>
      <h4><a className="text-blue-700 underline" href="/api/lab5/hello">GET /api/lab5/hello (Next.js Route Handler)</a></h4>
      <pre>{JSON.stringify(hello, null, 2)}</pre>
    </section>
  );
}
