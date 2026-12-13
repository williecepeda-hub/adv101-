
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const pathname = usePathname();
  const { darkMode, toggleTheme } = useTheme();

  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Skills", href: "/skills" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b bg-white dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          Willie.dev
        </Link>

        <div className="hidden gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                pathname === link.href
                  ? "font-bold text-blue-600"
                  : "text-gray-600 hover:text-blue-600 dark:text-gray-300"
              }
            >
              {link.name}
            </Link>
          ))}
        </div>

        <button
          onClick={toggleTheme}
          className="rounded-lg bg-gray-100 px-4 py-2 dark:bg-gray-800"
        >
          {darkMode ? "Light ☀️" : "Dark 🌙"}
        </button>
      </div>
    </nav>
  );
}
