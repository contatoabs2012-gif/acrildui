"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const serviceLinks = [
  { label: "Acrílicos Personalizados", href: "/servicos/acrilicos" },
  { label: "Placas e Sinalização", href: "/servicos/placas-sinalizacao" },
  { label: "Impressão Digital", href: "/servicos/impressao-digital" },
  { label: "Fachadas e Letras Caixas", href: "/servicos/fachadas" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(15,15,15,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,215,0,0.15)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#inicio" className="flex items-center">
            <Image
              src="/logo-acriludi.svg"
              alt="AcrilUdi – Comunicação Visual"
              width={160}
              height={53}
              className="h-10 w-auto object-contain"
              priority
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {/* Início */}
            <a
              href="#inicio"
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--yellow)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
            >
              Início
            </a>

            {/* Serviços dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <a
                href="/#servicos"
                className="flex items-center gap-1 text-sm font-medium transition-colors duration-200"
                style={{ color: servicesOpen ? "var(--yellow)" : "var(--text-muted)" }}
              >
                Serviços
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  style={{
                    transform: servicesOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s",
                  }}
                >
                  <path
                    d="M6 9l6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

              {servicesOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: "50%",
                    transform: "translateX(-50%)",
                    minWidth: "240px",
                    paddingTop: "12px",
                  }}
                >
                <div
                  style={{
                    backgroundColor: "rgba(15,15,15,0.98)",
                    border: "1px solid rgba(255,215,0,0.2)",
                    borderRadius: "12px",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
                    padding: "8px",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  {serviceLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm transition-all duration-150"
                      style={{ color: "var(--text-muted)" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "rgba(255,215,0,0.08)";
                        e.currentTarget.style.color = "var(--yellow)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                        e.currentTarget.style.color = "var(--text-muted)";
                      }}
                    >
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          backgroundColor: "var(--yellow)",
                          flexShrink: 0,
                          opacity: 0.7,
                        }}
                      />
                      {link.label}
                    </Link>
                  ))}
                  <div style={{ borderTop: "1px solid rgba(255,215,0,0.1)", margin: "6px 0" }} />
                  <a
                    href="/#servicos"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-150"
                    style={{ color: "var(--yellow)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "rgba(255,215,0,0.08)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    Ver todos os serviços →
                  </a>
                </div>
                </div>
              )}
            </div>

            {/* Other links */}
            {[
              { label: "Portfólio", href: "#portfolio" },
              { label: "Sobre Nós", href: "#sobre" },
              { label: "Contato", href: "#contato" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors duration-200"
                style={{ color: "var(--text-muted)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--yellow)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/localizacao"
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--yellow)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
            >
              Localização
            </Link>

            <Link
              href="/orcamento"
              className="px-5 py-2 rounded-full text-sm font-bold transition-all duration-200"
              style={{ backgroundColor: "var(--yellow)", color: "#000" }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Solicitar Orçamento
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span
              className="block w-6 h-0.5 transition-all duration-300"
              style={{
                backgroundColor: "var(--yellow)",
                transform: menuOpen ? "rotate(45deg) translate(4px, 4px)" : "none",
              }}
            />
            <span
              className="block w-6 h-0.5 transition-all duration-300"
              style={{
                backgroundColor: "var(--yellow)",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-6 h-0.5 transition-all duration-300"
              style={{
                backgroundColor: "var(--yellow)",
                transform: menuOpen ? "rotate(-45deg) translate(4px, -4px)" : "none",
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden px-4 pb-6 pt-2"
          style={{ backgroundColor: "rgba(15,15,15,0.98)" }}
        >
          <nav className="flex flex-col gap-1">
            <a
              href="#inicio"
              onClick={() => setMenuOpen(false)}
              className="text-base font-medium py-3 border-b"
              style={{ color: "var(--text-muted)", borderColor: "rgba(255,215,0,0.1)" }}
            >
              Início
            </a>

            {/* Mobile Serviços expandable */}
            <div style={{ borderBottom: "1px solid rgba(255,215,0,0.1)" }}>
              <div className="flex items-center justify-between py-3">
                <a
                  href="/#servicos"
                  onClick={() => setMenuOpen(false)}
                  className="text-base font-medium"
                  style={{ color: "var(--text-muted)" }}
                >
                  Serviços
                </a>
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="p-1"
                  aria-label="Expandir serviços"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    style={{
                      color: "var(--yellow)",
                      transform: mobileServicesOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s",
                    }}
                  >
                    <path
                      d="M6 9l6 6 6-6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
              {mobileServicesOpen && (
                <div className="pb-2 flex flex-col gap-1">
                  {serviceLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 py-2 pl-4 text-sm"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <span
                        style={{
                          width: 5,
                          height: 5,
                          borderRadius: "50%",
                          backgroundColor: "var(--yellow)",
                          flexShrink: 0,
                        }}
                      />
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {[
              { label: "Portfólio", href: "#portfolio" },
              { label: "Sobre Nós", href: "#sobre" },
              { label: "Contato", href: "#contato" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-base font-medium py-3 border-b"
                style={{ color: "var(--text-muted)", borderColor: "rgba(255,215,0,0.1)" }}
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/localizacao"
              onClick={() => setMenuOpen(false)}
              className="text-base font-medium py-3 border-b"
              style={{ color: "var(--text-muted)", borderColor: "rgba(255,215,0,0.1)" }}
            >
              Localização
            </Link>

            <Link
              href="/orcamento"
              onClick={() => setMenuOpen(false)}
              className="mt-3 px-5 py-3 rounded-full text-center font-bold"
              style={{ backgroundColor: "var(--yellow)", color: "#000" }}
            >
              Solicitar Orçamento
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
