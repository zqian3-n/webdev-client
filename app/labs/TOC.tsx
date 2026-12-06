"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/labs", id: "wd-home-link", label: "Home", match: (p: string) => p === "/labs" },
  { href: "/labs/lab1", id: "wd-lab1-link", label: "Lab 1", match: (p: string) => p.endsWith("/lab1") || p.includes("/lab1/") },
  { href: "/labs/lab2", id: "wd-lab2-link", label: "Lab 2", match: (p: string) => p.includes("/lab2") },
  { href: "/labs/lab3", id: "wd-lab3-link", label: "Lab 3", match: (p: string) => p.includes("/lab3") },
  { href: "/labs/lab4", id: "wd-lab4-link", label: "Lab 4", match: (p: string) => p.includes("/lab4") },
  { href: "/labs/lab5", id: "wd-lab5-link", label: "Lab 5", match: (p: string) => p.includes("/lab5") },
  { href: "/labs/lab6", id: "wd-lab6-link", label: "Lab 6", match: (p: string) => p.includes("/lab6") },
  { href: "https://kambaz.dev/book/ch1", id: "wd-toc-book-link", label: "Chapter 1", match: () => false },
  { href: "/", id: "wd-kambaz-link", label: "Kambaz", match: () => false },
] as const;

const linkStyle = "block rounded px-3 py-2 no-underline hover:bg-neutral-100";

const activeStyle = {
  backgroundColor: "#2563eb",
  color: "white",
  borderRadius: "4px",
  padding: "2px 8px",
  textDecoration: "none",
};

export default function TOC() {
  const pathname = usePathname() ?? "";
  return (
    <div id="wd-labs-toc">
    <ul className="m-0 flex list-none flex-col gap-1 p-0">
      {LINKS.map((link) => {
        const active = link.match(pathname);
        return (
          <li key={link.id}>
            <Link
              href={link.href}
              id={link.id}
              className={linkStyle}
              style={active ? activeStyle : undefined}
              aria-current={active ? "page" : undefined}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
    <p>Zhihao Qian - learning web development</p>
    <a id="wd-github" href="https://github.com/zqian3-n/webdev-client">My GitHub repository</a>
    <a className={linkStyle} id="wd-server-github" href={process.env.NEXT_PUBLIC_SERVER_GITHUB_URL || "https://github.com/zqian3-n/webdev-server"}>Node server GitHub repository</a>
    <a className={linkStyle} id="wd-server-link" href={process.env.NEXT_PUBLIC_HTTP_SERVER}>Node HTTP server</a>
    </div>
  );
}
