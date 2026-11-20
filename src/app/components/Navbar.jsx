"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "@/lib/auth-client";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: session, isPending } = useSession();

  const links = (
    <>
      <li><Link href="/">Home</Link></li>
      <li><Link href="/workouts">Workouts</Link></li>
      <li><Link href="/about">About</Link></li>
      {session?.user && (
        <li><Link href="/profile">Profile</Link></li>
      )}
    </>
  );

  const authLinks = session ? (
    <>
      <li>
        <span>Welcome, {session.user.name}</span>
      </li>
      <li>
  <button
    onClick={() => signOut()}
    className="btn btn-error btn-sm gap-2 rounded-lg border-none bg-[#E63946] px-5 text-white hover:bg-[#c92d39]"
  >
    <icon-placeholder />
    Sign Out
  </button>
</li>
    </>
  ) : (
    <>
      <li>
        <Link
          href="/sign-in"
          className="font-semibold hover:text-primary transition-colors"
        >
          Sign In
        </Link>
      </li>
      <li>
        <Link
          href="/sign-up"
          className="btn relative -top-1 border-0 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
        >
          Sign Up <span className="text-lg">→</span>
        </Link>
      </li>
    </>
  );

  if (isPending) {
    return <div className="navbar bg-base-100">Loading...</div>;
  }

  return (
    <div className="navbar bg-base-100 shadow-sm px-4">
      <div className="navbar-start">
        <Link href="/" className="text-xl font-bold">
          PulseFit
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>

      <div className="navbar-end hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{authLinks}</ul>
      </div>

      <div className="navbar-end lg:hidden">
        <button
          className="btn btn-ghost"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {isMenuOpen && (
        <div className="absolute right-4 top-16 z-50 rounded-box bg-base-100 shadow-lg lg:hidden">
          <ul className="menu p-3" onClick={() => setIsMenuOpen(false)}>
            {links}
            {authLinks}
          </ul>
        </div>
      )}
    </div>
  );
}