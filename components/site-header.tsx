"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { site, whatsappLink } from "@/data/site";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu with Escape for keyboard users.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label={`${site.name}, inicio`} onClick={close}>
        <Image
          src="/images/logo-bo.png"
          alt=""
          width={243}
          height={272}
          priority
          className="brand-logo"
        />
        <span className="brand-text">
          <span className="brand-name">{site.professional}</span>
          <span className="brand-role">{site.role}</span>
        </span>
      </a>

      <button
        type="button"
        className="menu-toggle"
        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>

      <nav
        id="primary-navigation"
        className={`navigation${menuOpen ? " navigation-open" : ""}`}
        aria-label="Navegación principal"
      >
        {site.navigation.map((item) => (
          <a href={item.href} key={item.href} onClick={close}>
            {item.label}
          </a>
        ))}
        <a
          href={whatsappLink(site.messages.booking)}
          className="nav-cta"
          target="_blank"
          rel="noopener noreferrer"
          onClick={close}
        >
          Agendar hora <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
