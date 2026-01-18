"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "register", path: "/register" },
  { name: "login", path: "/login" },
  { name: "forgot-password", path: "/forgot-password" },
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <div>
      {navLinks.map((link) => {
        const isActive =
          pathname === link.path || pathname.startsWith(link.path + "/");
        return (
          <Link
            key={link.path}
            href={link.path}
            style={{ marginRight: 15 }}
            className={isActive ? "font-bold mr-4" : "text-blue-500 mr-4"}
          >
            {link.name}
          </Link>
        );
      })}
      {children}
      <footer style={{ padding: "20px", backgroundColor: "ghostwhite" }}>
        Footer content
      </footer>
    </div>
  );
}
