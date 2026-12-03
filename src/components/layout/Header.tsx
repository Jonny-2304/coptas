"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Logo } from "@/components/layout/Logo";
import type { NavLink, SanityImage } from "@/lib/sanity/types";
import { cn } from "@/lib/utils";

interface HeaderProps {
  navLinks: NavLink[];
  logo?: SanityImage | null;
  siteName: string;
}

export function Header({ navLinks, logo, siteName }: HeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuTop, setMenuTop] = useState(0);
  const headerRef = useRef<HTMLElement>(null);
  const menuId = useId();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  function toggleMobileMenu() {
    if (!mobileOpen) {
      // Place the menu directly under the header's current bottom edge.
      setMenuTop(headerRef.current?.getBoundingClientRect().bottom ?? 0);
    }
    setMobileOpen((open) => !open);
  }

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-brand-100/80 bg-surface-elevated/90 shadow-[var(--shadow-soft)] backdrop-blur-md"
          : "border-b border-brand-100 bg-surface-elevated/95 backdrop-blur-sm",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-8 lg:px-8">
        <Logo size="header" priority logo={logo} siteName={siteName} />

        <nav className="hidden xl:block" aria-label="Main navigation">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={`${link.href}-${link.label}`}>
                <NavLink href={link.href} active={isActive(pathname, link.href)}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex shrink-0 items-center justify-center rounded-lg p-2.5 text-brand-700 ring-1 ring-brand-100 transition-colors hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 xl:hidden"
          aria-expanded={mobileOpen}
          aria-controls={menuId}
          onClick={toggleMobileMenu}
        >
          <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/*
        Rendered into <body> rather than inside the header: the header's
        backdrop-filter would otherwise become the containing block for these
        fixed elements, clipping them (and rendering blank on iOS Safari).
      */}
      {mobileOpen &&
        createPortal(
          <div className="xl:hidden">
            <div
              className="fixed inset-x-0 bottom-0 z-40 bg-brand-950/30"
              style={{ top: menuTop }}
              aria-hidden="true"
              onClick={() => setMobileOpen(false)}
            />
            <nav
              id={menuId}
              className="fixed inset-x-0 z-50 overflow-y-auto border-t border-brand-100 bg-surface-elevated shadow-[var(--shadow-soft)]"
              style={{ top: menuTop, maxHeight: `calc(100dvh - ${menuTop}px)` }}
              aria-label="Mobile navigation"
            >
              <ul className="flex flex-col px-4 py-4">
                {navLinks.map((link) => (
                  <li key={`${link.href}-${link.label}`}>
                    <NavLink
                      href={link.href}
                      active={isActive(pathname, link.href)}
                      mobile
                      onNavigate={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>,
          document.body,
        )}
    </header>
  );
}

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href.startsWith("#")) return false;
  return pathname.startsWith(href);
}

function NavLink({
  href,
  active,
  children,
  mobile = false,
  onNavigate,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const classes = cn(
    "relative block rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
    mobile ? "py-3.5 text-base" : "whitespace-nowrap",
    active
      ? "text-brand-950"
      : "text-brand-600 hover:text-brand-900",
  );

  const content = (
    <>
      {children}
      {active && !mobile && (
        <span
          className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-accent-green to-accent-teal"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href.startsWith("#") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes} onClick={onNavigate}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onNavigate}>
      {content}
    </Link>
  );
}

function MenuIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
