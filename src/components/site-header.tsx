"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowIcon } from "@/components/arrow-icon";
import { businessDetails } from "@/config/site";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/studio", label: "Studio" },
  { href: "/find-us", label: "Find us" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [overHero, setOverHero] = useState(pathname === "/");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (pathname !== "/") return;

    const hero = document.getElementById("home-hero");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setOverHero(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const dialog = menuRef.current;
    if (!dialog) return;

    if (menuOpen && !dialog.open) dialog.showModal();
    if (!menuOpen && dialog.open) dialog.close();
  }, [menuOpen]);

  function closeMenu() {
    if (menuRef.current?.open) menuRef.current.close();
    setMenuOpen(false);
  }

  return (
    <header
      className="site-header"
      data-over-hero={pathname === "/" && overHero}
    >
      <Link aria-label={`${businessDetails.name} home`} className="site-brand" href="/">
        <span className="site-brand-name">Nimol</span>
        <span className="site-brand-caption">Nails and Beauty Studio</span>
      </Link>

      <nav aria-label="Main navigation" className="desktop-navigation">
        {navigation.map((item) => (
          <Link
            aria-current={pathname === item.href ? "page" : undefined}
            href={item.href}
            key={item.href}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <Link className="header-book button button-light" href="/book">
        Book appointment <ArrowIcon />
      </Link>

      <button
        aria-controls="mobile-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        className="menu-toggle"
        onClick={() => setMenuOpen(true)}
        type="button"
      >
        <span />
        <span />
      </button>

      <dialog
        aria-label="Mobile navigation"
        className="mobile-navigation"
        id="mobile-navigation"
        onCancel={closeMenu}
        onClose={closeMenu}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeMenu();
          }
        }}
        ref={menuRef}
      >
        <div className="mobile-navigation-content">
          <div className="mobile-navigation-heading">
            <span>Menu</span>
            <button
              aria-label="Close navigation menu"
              className="icon-button"
              onClick={closeMenu}
              type="button"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <nav aria-label="Mobile navigation links">
            {navigation.map((item) => (
              <Link
                aria-current={pathname === item.href ? "page" : undefined}
                href={item.href}
                key={item.href}
                onClick={closeMenu}
              >
                {item.label}
                <ArrowIcon />
              </Link>
            ))}
            <Link className="button" href="/book" onClick={closeMenu}>
              Book appointment <ArrowIcon />
            </Link>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
