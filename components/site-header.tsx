"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, UserRound, X } from "lucide-react";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#d6b76f]/25 bg-[#12333a] text-white">
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-5 md:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-left"
          aria-label="Pastor K home"
        >
          <span className="relative size-12 shrink-0 overflow-hidden rounded-full border-2 border-[#d7b66b] bg-[#f7f1df] shadow-sm">
            <Image
              src="/pastor-k-emblem.png"
              alt=""
              fill
              sizes="48px"
              className="object-cover"
              priority
            />
          </span>
          <span>
            <span className="block font-serif text-[18px] leading-none text-[#fffaf0] md:text-[21px]">
              Pastor K
            </span>
            <span className="mt-1 block text-[8px] font-bold tracking-[.16em] text-[#dbc37f] uppercase md:text-[9px]">
              Daily Devotionals
            </span>
          </span>
        </Link>
        <button
          type="button"
          className="grid size-10 place-items-center text-[#f6edda] sm:hidden"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav
          className={`${menuOpen ? "absolute inset-x-0 top-20 flex border-b border-[#d6b76f]/20 bg-[#12333a] px-5 py-5 shadow-xl" : "hidden"} flex-col gap-4 sm:static sm:flex sm:flex-row sm:items-center sm:gap-5 sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none`}
          aria-label="Main navigation"
        >
          <Link href="/" className="nav-link" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link href="/devotionals" className="nav-link" onClick={() => setMenuOpen(false)}>
            Devotionals
          </Link>
          <Link href="/about" className="nav-link" onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <Link href="/prayer-request" className="nav-link" onClick={() => setMenuOpen(false)}>
            Prayer Request
          </Link>
          <Link href="/contact" className="nav-link" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
          <Link
            href="/admin/login"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d7b66b]/70 bg-[#d7b66b] px-4 py-2 text-xs font-bold text-[#173b35] shadow-sm"
            onClick={() => setMenuOpen(false)}
          >
            <UserRound size={14} /> Admin Login
          </Link>
        </nav>
      </div>
    </header>
  );
}
