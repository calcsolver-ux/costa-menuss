"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/data/site";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M2.5 4.5 6 8l3.5-3.5" />
    </svg>
  );
}

export function MainNav() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    }
    function onClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  return (
    <nav ref={navRef} aria-label="Main" className="text-sm font-semibold text-brand-dark">
      {/* Desktop */}
      <ul className="hidden items-center gap-1 lg:flex">
        {NAV.map((entry) =>
          "children" in entry ? (
            <li
              key={entry.label}
              className="relative"
              onMouseEnter={() => setOpen(entry.label)}
              onMouseLeave={() => setOpen(null)}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={open === entry.label}
                onClick={() => setOpen(open === entry.label ? null : entry.label)}
                onFocus={() => setOpen(entry.label)}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 transition hover:bg-brand-soft hover:text-brand ${
                  open === entry.label ? "bg-brand-soft text-brand" : ""
                }`}
              >
                {entry.label}
                <Chevron open={open === entry.label} />
              </button>
              <div className={`absolute left-0 top-full z-50 pt-2 ${open === entry.label ? "" : "hidden"}`}>
                  <ul className="w-64 overflow-hidden rounded-2xl border border-border bg-white py-2 shadow-xl shadow-brand-dark/10">
                    {entry.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={() => setOpen(null)}
                          className="block px-4 py-2 font-medium text-body transition hover:bg-paper hover:text-brand"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
              </div>
            </li>
          ) : (
            <li key={entry.href}>
              <Link
                href={entry.href}
                className="block rounded-full px-3.5 py-2 transition hover:bg-brand-soft hover:text-brand"
              >
                {entry.label}
              </Link>
            </li>
          ),
        )}
      </ul>

      {/* Mobile toggle */}
      <button
        type="button"
        aria-expanded={mobileOpen}
        aria-controls="mobile-nav"
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        onClick={() => setMobileOpen(!mobileOpen)}
        className="flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 lg:hidden"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {mobileOpen ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 5h14M3 10h14M3 15h14" />}
        </svg>
        Menu
      </button>

      {/* Mobile panel */}
      <div
          id="mobile-nav"
          className={`absolute inset-x-0 top-full max-h-[80vh] overflow-y-auto border-b border-border bg-paper shadow-lg lg:hidden ${mobileOpen ? "" : "hidden"}`}
        >
          <ul className="mx-auto max-w-6xl px-4 py-3">
            {NAV.map((entry) =>
              "children" in entry ? (
                <li key={entry.label} className="border-b border-border/60 last:border-0">
                  <button
                    type="button"
                    aria-expanded={mobileGroup === entry.label}
                    onClick={() => setMobileGroup(mobileGroup === entry.label ? null : entry.label)}
                    className="flex w-full items-center justify-between py-3 text-left text-base"
                  >
                    {entry.label}
                    <Chevron open={mobileGroup === entry.label} />
                  </button>
                  <ul className={`pb-3 pl-3 ${mobileGroup === entry.label ? "" : "hidden"}`}>
                      {entry.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-2 py-2 font-medium text-body hover:bg-brand-soft hover:text-brand"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </li>
              ) : (
                <li key={entry.href} className="border-b border-border/60 last:border-0">
                  <Link
                    href={entry.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-3 text-base"
                  >
                    {entry.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
      </div>
    </nav>
  );
}
