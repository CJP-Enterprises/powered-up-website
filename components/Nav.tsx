"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/services";
import { townsForMenu } from "@/lib/towns";

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const BurgerIcon = ({ open }: { open: boolean }) =>
  open ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );

const Caret = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

type NavLink = { href: string; label: string; match?: string; towns?: boolean };

const LINKS: NavLink[] = [
  { href: "/gallery", label: "Gallery", match: "/gallery" },
  { href: "/blog", label: "Blog", match: "/blog" },
  { href: "/services", label: "Services", match: "/services" },
  { href: "/service-areas", label: "Service Area", match: "/service-areas", towns: true },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#faq", label: "FAQ" },
  { href: "/contact", label: "Book a Call" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [townsOpen, setTownsOpen] = useState(false);
  const dropRef = useRef<HTMLLIElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const lastInput = useRef("");

  // While the town list is open: Escape or a tap anywhere else closes it.
  useEffect(() => {
    if (!townsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (dropRef.current?.contains(document.activeElement)) toggleRef.current?.focus();
      setTownsOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!dropRef.current?.contains(e.target as Node)) setTownsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [townsOpen]);

  // Close both menus on route change.
  useEffect(() => {
    setOpen(false);
    setTownsOpen(false);
  }, [pathname]);

  const onTownPage = townsForMenu.some((t) => pathname === `/${t.slug}`);

  // Prevent body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (l: NavLink) =>
    l.match ? pathname === l.match || pathname.startsWith(`${l.match}/`) : false;

  return (
    <nav className="nav">
      <div className="wrap nav-inner">
        <Link href="/" className="nav-logo" onClick={() => setOpen(false)}>
          <div className="nav-logo-badge">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-68.png" alt="Powered Up LLC" />
          </div>
          <span className="nav-logo-text">
            POWERED <span>UP</span>
          </span>
        </Link>

        <ul className="nav-links">
          {LINKS.map((l) =>
            l.towns ? (
              <li
                key={l.label}
                className={`nav-drop${townsOpen ? " open" : ""}`}
                ref={dropRef}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setTownsOpen(true);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") setTownsOpen(false);
                }}
                onPointerDown={(e) => {
                  lastInput.current = e.pointerType;
                }}
                onKeyDown={() => {
                  lastInput.current = "keyboard";
                }}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setTownsOpen(false);
                }}
              >
                <Link href={l.href} className={isActive(l) || onTownPage ? "active" : undefined}>
                  {l.label}
                </Link>
                <button
                  ref={toggleRef}
                  type="button"
                  className="nav-drop-toggle"
                  aria-label="Show service area towns"
                  aria-expanded={townsOpen}
                  aria-controls="nav-towns"
                  // A mouse already opened it by hovering; only touch and keyboard toggle.
                  onClick={() => setTownsOpen((v) => (lastInput.current === "mouse" ? true : !v))}
                >
                  <Caret />
                </button>
                <ul id="nav-towns" className="nav-drop-menu">
                  {townsForMenu.map((t) => (
                    <li key={t.slug}>
                      <Link
                        href={`/${t.slug}`}
                        className={pathname === `/${t.slug}` ? "active" : undefined}
                        onClick={() => setTownsOpen(false)}
                      >
                        {t.townName}
                      </Link>
                    </li>
                  ))}
                  <li className="nav-drop-all">
                    <Link href="/service-areas" onClick={() => setTownsOpen(false)}>
                      All service areas
                    </Link>
                  </li>
                </ul>
              </li>
            ) : (
              <li key={l.label}>
                <Link href={l.href} className={isActive(l) ? "active" : undefined}>
                  {l.label}
                </Link>
              </li>
            )
          )}
        </ul>

        <div className="nav-right">
          <a href="sms:+15086225919" className="nav-text">
            Text us
          </a>
          <a href="tel:+15086225919" className="nav-cta">
            <PhoneIcon />
            Call (508) 622-5919
          </a>
          <button
            type="button"
            className="nav-burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <BurgerIcon open={open} />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu${open ? " open" : ""}`}>
        {LINKS.map((l) => (
          <Link
            key={l.label}
            href={l.href}
            className={isActive(l) ? "active" : undefined}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </Link>
        ))}

        <Link
          href="/services"
          className="mobile-menu-group-label"
          onClick={() => setOpen(false)}
        >
          Services
        </Link>
        {services.map((s) => (
          <Link
            key={s.slug}
            href={`/services/${s.slug}`}
            className={`mobile-menu-sub${pathname === `/services/${s.slug}` ? " active" : ""}`}
            onClick={() => setOpen(false)}
          >
            {s.serviceName}
          </Link>
        ))}

        <Link
          href="/service-areas"
          className="mobile-menu-group-label"
          onClick={() => setOpen(false)}
        >
          Service Area
        </Link>
        {townsForMenu.map((t) => (
          <Link
            key={t.slug}
            href={`/${t.slug}`}
            className={`mobile-menu-sub${pathname === `/${t.slug}` ? " active" : ""}`}
            onClick={() => setOpen(false)}
          >
            {t.townFull}
          </Link>
        ))}
        <Link
          href="/service-areas"
          className={`mobile-menu-sub${pathname === "/service-areas" ? " active" : ""}`}
          onClick={() => setOpen(false)}
        >
          All service areas
        </Link>

        <a href="tel:+15086225919" className="mobile-menu-cta" onClick={() => setOpen(false)}>
          <PhoneIcon />
          Call (508) 622-5919
        </a>
        <a href="sms:+15086225919" className="mobile-menu-cta" onClick={() => setOpen(false)}>
          Text us at (508) 622-5919
        </a>
      </div>
    </nav>
  );
}
