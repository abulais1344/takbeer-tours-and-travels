"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, Moon, Sun } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    const storedTheme = window.localStorage.getItem("theme");

    if (storedTheme) {
      return storedTheme === "dark";
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    window.localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((current) => {
      const next = !current;
      document.documentElement.classList.toggle("dark", next);
      window.localStorage.setItem("theme", next ? "dark" : "light");
      return next;
    });
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-[#0F6D5B]/10 bg-[#f8f6f2] dark:border-[#C8A951]/10 dark:bg-[#081a17]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-20 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex flex-col leading-none">
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C8A951] dark:text-[#e6cf91]">
                Al Rashdan
              </span>
              <span className="mt-2 text-xl font-bold text-[#0F6D5B] dark:text-[#f4e4b4] sm:text-2xl">
                Tours & Travels
              </span>
            </Link>
          </div>

          <div className="hidden items-center gap-8 md:flex">
            <Link href="/" className="text-sm font-medium tracking-[0.04em] text-[#35524a] transition-colors hover:text-[#0F6D5B] dark:text-[#d5dfda] dark:hover:text-[#f4e4b4]">
              Home
            </Link>
            <Link href="/packages" className="text-sm font-medium tracking-[0.04em] text-[#35524a] transition-colors hover:text-[#0F6D5B] dark:text-[#d5dfda] dark:hover:text-[#f4e4b4]">
              Packages
            </Link>
            <Link href="/about" className="text-sm font-medium tracking-[0.04em] text-[#35524a] transition-colors hover:text-[#0F6D5B] dark:text-[#d5dfda] dark:hover:text-[#f4e4b4]">
              About
            </Link>
            <Link href="/contact" className="text-sm font-medium tracking-[0.04em] text-[#35524a] transition-colors hover:text-[#0F6D5B] dark:text-[#d5dfda] dark:hover:text-[#f4e4b4]">
              Contact
            </Link>
            <Link href="/blog" className="text-sm font-medium tracking-[0.04em] text-[#35524a] transition-colors hover:text-[#0F6D5B] dark:text-[#d5dfda] dark:hover:text-[#f4e4b4]">
              Blog
            </Link>
            <Button onClick={toggleTheme} variant="outline" size="icon-sm" className="shrink-0">
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </div>

          <div className="flex items-center md:hidden">
            <Button onClick={toggleTheme} variant="outline" size="icon-sm" className="mr-2 shrink-0">
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button variant="outline" size="icon-sm" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {isOpen && (
          <div className="border-t border-[#0F6D5B]/10 py-3 md:hidden dark:border-[#C8A951]/10">
            <div className="space-y-1 rounded-xl bg-white/80 px-3 py-3 dark:bg-[#102421]">
              <Link href="/" className="block rounded-xl px-3 py-2 text-sm font-medium text-[#35524a] transition-colors hover:bg-[#f4eee2] hover:text-[#0F6D5B] dark:text-[#d5dfda] dark:hover:bg-white/5 dark:hover:text-[#f4e4b4]">
                Home
              </Link>
              <Link href="/packages" className="block rounded-xl px-3 py-2 text-sm font-medium text-[#35524a] transition-colors hover:bg-[#f4eee2] hover:text-[#0F6D5B] dark:text-[#d5dfda] dark:hover:bg-white/5 dark:hover:text-[#f4e4b4]">
                Packages
              </Link>
              <Link href="/about" className="block rounded-xl px-3 py-2 text-sm font-medium text-[#35524a] transition-colors hover:bg-[#f4eee2] hover:text-[#0F6D5B] dark:text-[#d5dfda] dark:hover:bg-white/5 dark:hover:text-[#f4e4b4]">
                About
              </Link>
              <Link href="/contact" className="block rounded-xl px-3 py-2 text-sm font-medium text-[#35524a] transition-colors hover:bg-[#f4eee2] hover:text-[#0F6D5B] dark:text-[#d5dfda] dark:hover:bg-white/5 dark:hover:text-[#f4e4b4]">
                Contact
              </Link>
              <Link href="/blog" className="block rounded-xl px-3 py-2 text-sm font-medium text-[#35524a] transition-colors hover:bg-[#f4eee2] hover:text-[#0F6D5B] dark:text-[#d5dfda] dark:hover:bg-white/5 dark:hover:text-[#f4e4b4]">
                Blog
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}