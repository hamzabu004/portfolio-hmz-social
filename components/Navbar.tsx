"use client";

import * as React from "react";
import { ButtonPrimary } from "@/components/ButtonPrimary";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_ITEMS = [
  { label: "Main", href: "#main" },
  { label: "Projects", href: "#project" },
  { label: "Extra", href: "#extra" },
];

function MenuIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
    </svg>
  );
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
    }

    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeDrawer = () => setIsOpen(false);

  return (
    <header
      className={[
        "sticky top-0 z-50 w-full border-b border-hairline transition-all duration-200",
        isScrolled ? "is-scrolled bg-background/90 backdrop-blur-md shadow-[0_1px_0_0_var(--color-hairline)]" : "bg-background",
      ].join(" ")}
    >
      <div className=" mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        {/*Logo*/}
        <a href="#top" className="type-label-caps text-foreground text-2xl tracking-[0.08em]">
          HMZ<span className="text-border">.</span>SOCIAL
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="story-link type-label-caps text-foreground/75 hover:text-foreground">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <ButtonPrimary asChild>
            <a href="#extra">Let&apos;s Talk</a>
          </ButtonPrimary>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-hairline bg-background text-foreground transition hover:border-border md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
        </button>
      </div>

      {isOpen ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Close menu overlay"
            className="absolute inset-0 bg-foreground/10 backdrop-blur-sm"
            onClick={closeDrawer}
          />
          <aside
            id="mobile-navigation"
            className="absolute left-0 right-0 top-0 flex w-full flex-col border-b border-hairline bg-background px-6 py-6 text-foreground shadow-[0_0_0_1px_var(--color-hairline)]"
          >
            <div className="flex items-center justify-between gap-3 border-b border-hairline pb-4">
              <span className="type-label-caps text-base tracking-[0.08em]">Menu</span>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center border border-hairline bg-background text-foreground transition hover:border-border"
                aria-label="Close menu"
                onClick={closeDrawer}
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-6" aria-label="Mobile primary">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="story-link type-label-caps text-xl text-foreground/85 hover:text-foreground"
                  onClick={closeDrawer}
                >
                  {item.label}
                </a>
              ))}

              <div className="pt-2">
                <div className="flex items-center justify-between gap-8">
                  <ThemeToggle />
                  <ButtonPrimary asChild>
                    <a href="#extra" onClick={closeDrawer}>
                      Let&apos;s Talk
                    </a>
                  </ButtonPrimary>
                </div>
              </div>
            </nav>
          </aside>
        </div>
      ) : null}
    </header>
  );
}
