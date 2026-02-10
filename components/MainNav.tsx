"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Acasă" },
  { href: "/despre-noi", label: "Despre noi" },
  { href: "/servicii", label: "Servicii" },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Contact" }
];

export function MainNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav-blur flex items-center justify-between rounded-full px-5 py-3 sm:px-6">
      <Link href="/" className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-apus-gold text-xs font-semibold text-black shadow-glow-gold">
          AS
        </div>
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg tracking-[0.16em] uppercase text-apus-ink">
            Apus Studio
          </span>
          <span className="text-[11px] uppercase tracking-[0.2em] text-apus-muted">
            Coafor · Frizerie · Manichiură
          </span>
        </div>
      </Link>

      <button
        type="button"
        className="ml-auto mr-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-apus-outline bg-apus-surface-soft text-apus-ink sm:hidden"
        aria-label="Deschide meniul"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <div className="space-y-1.5">
          <span
            className={`block h-[2px] w-4 rounded-full bg-apus-ink transition-transform ${
              open ? "translate-y-[5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-4 rounded-full bg-apus-ink transition-opacity ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-[2px] w-4 rounded-full bg-apus-ink transition-transform ${
              open ? "-translate-y-[5px] -rotate-45" : ""
            }`}
          />
        </div>
      </button>

      <div className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.22em] text-apus-muted sm:flex">
        {links.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`relative transition hover:text-apus-ink ${
                active ? "text-apus-ink" : ""
              }`}
            >
              {link.label}
              {active && (
                <span className="absolute -bottom-1 left-0 h-px w-6 bg-apus-gold" />
              )}
            </Link>
          );
        })}
      </div>

      <div className="ml-3 hidden sm:block">
        <Link href="/contact" className="btn-primary text-xs">
          Programează-te
        </Link>
      </div>

      {open && (
        <div className="fixed inset-0 z-20 sm:hidden">
          <button
            type="button"
            aria-label="Închide meniul"
            className="absolute inset-0 bg-black/90"
            onClick={() => setOpen(false)}
          />
          <div className="relative mt-[72px] px-4">
            <div className="flex flex-col gap-1 rounded-3xl border border-apus-outline bg-apus-bg/95 px-4 py-4 shadow-panel-soft">
            {links.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-2xl px-3 py-2 text-sm ${
                    active
                      ? "bg-apus-surface-soft text-apus-ink"
                      : "text-apus-muted hover:bg-apus-surface-soft/70 hover:text-apus-ink"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="h-1 w-1 rounded-full bg-apus-gold" />
                  )}
                </Link>
              );
            })}
            <Link
              href="tel:0764573546"
              className="mt-2 flex items-center justify-center rounded-2xl bg-apus-gold px-3 py-2 text-sm font-semibold text-black"
              onClick={() => setOpen(false)}
            >
              Sună acum · 0764 573 546
            </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

