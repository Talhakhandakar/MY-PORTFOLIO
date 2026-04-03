"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const linkClass = (path: string) =>
    `font-medium transition-all duration-300 underline-offset-8 ${pathname === path
      ? "text-teal-600 underline"
      : "text-gray-700 hover:text-black hover:underline"
    }`;

  return (
    <nav className="bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-end items-center h-16 space-x-8">
          <Link href="/" className={linkClass("/")}>
            Home
          </Link>

          <Link href="/works" className={linkClass("/works")}>
            Works
          </Link>

          <Link href="/blog" className={linkClass("/blog")}>
            Blog
          </Link>

          <Link href="/contact" className={linkClass("/contact")}>
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
