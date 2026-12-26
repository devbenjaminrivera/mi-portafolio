"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { href: "/#inicio",           label: "Inicio" },
  { href: "/#proceso",   label: "Cómo trabajo" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/proyectos",  label: "Proyectos" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={`top-nav ${scrolled ? "scrolled" : ""}`} role="banner">
        <div className="top-nav-inner">

          {/* Logo */}
          <Link href="/" className="top-nav-logo" onClick={() => setOpen(false)} style={{ display: "flex", alignItems: "center" }}>
            <Image
              src="/logo-burdeo.png"
              alt="KimTech"
              width={728}
              height={151}
              loading="eager"
              style={{
                height: scrolled ? "26px" : "30px",
                width: "auto",
                objectFit: "contain",
                display: "block",
                transition: "height 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            />
          </Link>

          {/* Desktop links */}
          <ul className="top-nav-links" role="list">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`top-nav-link ${pathname === href ? "active" : ""}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <Link href="/#contacto" className="top-nav-cta">
            Contacto
          </Link>

          {/* Mobile hamburger */}
          <button
            className="nav-hamburger"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              style={{
                transform: open ? "translateY(7px) rotate(45deg)" : undefined,
              }}
            />
            <span style={{ opacity: open ? 0 : 1 }} />
            <span
              style={{
                transform: open ? "translateY(-7px) rotate(-45deg)" : undefined,
              }}
            />
          </button>
        </div>
      </header>

      {/* Mobile panel */}
      <nav
        className={`nav-mobile-panel ${open ? "open" : ""}`}
        aria-label="Navegación móvil"
        style={{
          top: scrolled ? "3.75rem" : "var(--nav-h)",
          transition: "top 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {NAV_LINKS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="nav-mobile-link"
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}
        <Link
          href="/#contacto"
          className="nav-mobile-link"
          style={{ fontWeight: 900 }}
          onClick={() => setOpen(false)}
        >
          Contacto
        </Link>
      </nav>
    </>
  );
}
