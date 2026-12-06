"use client";

import { useState } from "react";
import Link from "next/link";
import { Activity, Dumbbell, LogOut, Menu, UserRound, X } from "lucide-react";
import { useSession, signOut } from "@/lib/auth-client";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: session, isPending } = useSession();

  function closeMenu() {
    setIsMenuOpen(false);
  }

  async function handleSignOut() {
    await signOut();
    closeMenu();
  }

  const links = (
    <>
      <li>
        <Link href="/" onClick={closeMenu} className="rounded-full px-4 py-2 text-sm font-semibold text-stone-600 transition hover:bg-stone-100 hover:text-[#171717]">
          Home
        </Link>
      </li>
      <li>
        <Link href="/workouts" onClick={closeMenu} className="rounded-full px-4 py-2 text-sm font-semibold text-stone-600 transition hover:bg-stone-100 hover:text-[#171717]">
          Workouts
        </Link>
      </li>
      <li>
        <Link href="/about" onClick={closeMenu} className="rounded-full px-4 py-2 text-sm font-semibold text-stone-600 transition hover:bg-stone-100 hover:text-[#171717]">
          About
        </Link>
      </li>
    </>
  );

  const authLinks = session ? (
    <>
      <li className="hidden text-right xl:block">
        <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-stone-400">Welcome back</span>
        <span className="block max-w-28 truncate text-sm font-bold text-stone-800">{session.user.name?.trim().split(/\s+/)[0] || "Athlete"}</span>
      </li>
      <li>
        <Link href="/dashboard" onClick={closeMenu} className="inline-flex h-11 items-center gap-2 rounded-full bg-[#16834A] px-5 text-sm font-bold text-white shadow-md shadow-green-900/10 transition hover:-translate-y-0.5 hover:bg-[#116b3b]">
          <Activity className="h-4 w-4" />
          My progress
        </Link>
      </li>
      <li>
        <Link href="/profile" onClick={closeMenu} aria-label="Profile settings" title="Profile settings" className="flex h-11 w-full items-center justify-start gap-2 rounded-xl px-4 text-stone-600 transition hover:bg-stone-100 hover:text-[#16834A] md:h-10 md:w-10 md:justify-center md:rounded-full md:border md:border-stone-200 md:bg-white md:px-0">
          <UserRound className="h-4 w-4" />
          <span className="md:hidden">Profile settings</span>
        </Link>
      </li>
      <li>
        <button onClick={handleSignOut} type="button" aria-label="Sign out" title="Sign out" className="flex h-11 w-full items-center justify-start gap-2 rounded-xl px-4 text-left text-[#E63946] transition hover:bg-red-50 md:h-10 md:w-10 md:justify-center md:rounded-full md:px-0 md:text-stone-500">
          <LogOut className="h-4 w-4" />
          <span className="md:hidden">Sign out</span>
        </button>
      </li>
    </>
  ) : (
    <>
      <li>
        <Link href="/sign-in" onClick={closeMenu} className="px-3 py-2 text-sm font-bold text-stone-600 transition hover:text-[#171717]">
          Sign in
        </Link>
      </li>
      <li>
        <Link href="/sign-up" onClick={closeMenu} className="inline-flex h-11 items-center gap-2 rounded-full bg-[#E63946] px-5 text-sm font-bold text-white shadow-md shadow-red-900/10 transition hover:-translate-y-0.5 hover:bg-[#c92d39]">
          Join PulseFit <span aria-hidden="true">→</span>
        </Link>
      </li>
    </>
  );

  if (isPending) {
    return (
      <div className="navbar sticky top-0 z-50 border-b border-stone-200/80 bg-[#fbfaf8]/95 px-5 shadow-sm sm:px-8 lg:px-12">
        <span className="h-10 w-36 animate-pulse rounded-full bg-stone-200" aria-label="Loading account" />
      </div>
    );
  }

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#fbfaf8]/95 shadow-[0_5px_24px_rgba(23,23,23,0.04)] backdrop-blur-xl">
      <div className="navbar mx-auto min-h-[76px] max-w-[1440px] gap-4 px-5 sm:px-8 lg:px-12">
        <div className="navbar-start">
          <Link href="/" onClick={closeMenu} className="group flex shrink-0 items-center gap-3" aria-label="PulseFit home">
            <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-[#171717] text-white shadow-lg shadow-stone-900/15 transition group-hover:-rotate-3">
              <Dumbbell className="h-5 w-5" strokeWidth={2.4} />
              <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#fbfaf8] bg-[#E63946]" />
            </span>
            <span>
              <span className="block text-lg font-black leading-none tracking-tight text-[#171717]">Pulse<span className="text-[#16834A]">Fit</span></span>
              <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.2em] text-stone-500">Train with purpose</span>
            </span>
          </Link>
        </div>

        <div className="navbar-center hidden md:flex">
          <ul className="menu menu-horizontal items-center rounded-full border border-stone-200 bg-white/80 p-1.5">{links}</ul>
        </div>

        <div className="navbar-end hidden md:flex">
          <ul className="menu menu-horizontal items-center gap-2 px-1">{authLinks}</ul>
        </div>

        <div className="navbar-end md:hidden">
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition hover:border-stone-400"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {isMenuOpen && (
          <div id="mobile-navigation" className="absolute inset-x-0 top-full border-b border-stone-200 bg-[#fbfaf8] px-5 pb-5 pt-2 shadow-xl md:hidden">
            <ul className="menu mx-auto max-w-[1440px] gap-1 p-0">
              {links}
              <li className="my-2 border-t border-stone-200" />
              {session?.user && (
                <li className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-stone-400">
                  Signed in as {session.user.name?.trim().split(/\s+/)[0] || "Athlete"}
                </li>
              )}
              {authLinks}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
