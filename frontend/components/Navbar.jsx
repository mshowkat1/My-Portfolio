'use client';

import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  return (
    <nav className="mx-auto flex w-full max-w-5xl items-center justify-between py-4">
      <Link href="/" className="font-semibold">Interview Simulation Platform</Link>
      <div className="flex items-center gap-3">
        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}
