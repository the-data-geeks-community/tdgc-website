"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/events", label: "Events" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-slate-200 px-6 py-4 md:px-12">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2"
          onClick={() => setOpen(false)}
        >
          <Image src="/assets/logo.png" alt="TDGC Logo" width={44} height={44} />
          <div className="flex flex-col">
            <span className="text-xl font-bold text-navy">The Data Geeks</span>
            <span className="text-xs font-semibold tracking-[0.4em] text-brand-green">
              COMMUNITY
            </span>
          </div>
        </Link>

        {/* desktop nav: hidden on phones */}
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-semibold text-navy transition-colors duration-200 hover:text-brand-green"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#join"
            className="rounded-lg bg-navy px-6 py-2.5 font-semibold text-white transition-colors duration-200 hover:bg-brand-green"
          >
            Join Us
          </Link>
        </nav>

        {/* burger button: phones only */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-navy md:hidden"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* mobile menu: only exists while open */}
      {open && (
        <nav
          id="mobile-menu"
          className="mt-4 flex flex-col gap-4 border-t border-slate-200 pt-4 md:hidden"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-semibold text-navy"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#join"
            onClick={() => setOpen(false)}
            className="rounded-lg bg-navy px-6 py-2.5 text-center font-semibold text-white"
          >
            Join Us
          </Link>
        </nav>
      )}
    </header>
  );
}