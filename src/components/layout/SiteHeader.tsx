"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { brand, headerCta, navLinks } from "@/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Mobile menu: lock page scroll, close on Escape, keep Tab focus inside, focus the first link.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusables = () =>
      Array.from(panelRef.current?.querySelectorAll<HTMLElement>("a, button") ?? []);
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;
      const items = [toggleRef.current, ...focusables()].filter(Boolean) as HTMLElement[];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    // Close if the viewport grows to desktop while the menu is open.
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, close]);

  return (
    <header id="top" className="sticky top-0 z-50 border-b border-line bg-charcoal">
      <div className="mx-auto flex h-[var(--header-h)] max-w-[88rem] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/#home"
          className="group flex items-center gap-3"
          aria-label={`${brand.name}, back to top`}
          onClick={() => setOpen(false)}
        >
          <Image
            src={brand.logo.mark}
            width={brand.logo.markWidth}
            height={brand.logo.markHeight}
            alt=""
            priority
            className="h-7 w-auto lg:h-8"
          />
          <span className="type-display text-[1.375rem] leading-none tracking-[0.04em] text-cream lg:text-2xl">
            {brand.name}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="type-label relative py-2 text-muted transition-colors duration-200 hover:text-cream after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-orange after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={headerCta.href}
            className="type-label group inline-flex items-center gap-2 rounded-full border border-orange px-5 py-2.5 text-cream transition-colors duration-200 hover:bg-orange hover:text-charcoal"
          >
            {headerCta.label}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </Link>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-cream transition-colors hover:text-orange lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => (open ? close() : setOpen(true))}
        >
          {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
        </button>
      </div>

      {/* Mobile / tablet menu: sits below the header bar, never over it. */}
      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[calc(var(--header-h)+1px)] overflow-y-auto bg-charcoal lg:hidden"
      >
        <nav aria-label="Mobile" className="flex min-h-full flex-col px-5 pb-10 pt-6 sm:px-8">
          <ul className="border-t border-line">
            {navLinks.map((link, i) => (
              <li key={link.href} className="border-b border-line">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-5 text-cream transition-colors hover:text-orange"
                >
                  <span className="type-display text-4xl leading-none sm:text-5xl">{link.label}</span>
                  <span className="type-label text-muted">{String(i + 1).padStart(2, "0")}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={headerCta.href}
            onClick={() => setOpen(false)}
            className="type-label mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-orange px-6 py-4 text-charcoal"
          >
            {headerCta.label}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </nav>
      </div>
    </header>
  );
}
