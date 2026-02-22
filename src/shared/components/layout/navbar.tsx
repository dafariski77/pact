"use client";

import Link from "next/link";
import { Button } from "@/shared/components/ui/button";
import { LogoSecureLink } from "../logo";
import { ThemeToggle } from "../theme-toggle";

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex h-20 items-center justify-between px-6 md:px-12 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
      <div className="flex items-center space-x-2">
        <Link href="/" className="flex items-center space-x-2 w-max">
          <LogoSecureLink />
        </Link>
      </div>

      <nav className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 space-x-8 text-sm font-medium text-slate-600 dark:text-slate-300">
        <Link href="#features" className="hover:text-primary transition-colors">
          Features
        </Link>
        <Link
          href="#how-it-works"
          className="hover:text-primary transition-colors"
        >
          How it Works
        </Link>
        <Link href="#pricing" className="hover:text-primary transition-colors">
          Pricing
        </Link>
        <Link href="#faq" className="hover:text-primary transition-colors">
          FAQ
        </Link>
      </nav>

      {/* Auth / CTA / Theme Toggle */}
      <div className="hidden md:flex items-center space-x-4">
        <ThemeToggle />
        <Button variant="ghost" className="text-slate-600 dark:text-slate-300">
          Log in
        </Button>
        <Button className="font-semibold shadow-sm rounded-standard dark:text-white">
          Start Escrow
        </Button>
      </div>
    </header>
  );
}
