"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("acriludi_cookie_consent");
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  function accept() {
    localStorage.setItem("acriludi_cookie_consent", "all");
    setVisible(false);
  }

  function acceptEssential() {
    localStorage.setItem("acriludi_cookie_consent", "essential");
    (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.("consent", "update", {
      ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied",
    });
    setVisible(false);
  }

  function dismiss() {
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "24px",
        left: "24px",
        zIndex: 9999,
        maxWidth: "360px",
        width: "calc(100vw - 48px)",
        backgroundColor: "rgba(18,18,18,0.98)",
        border: "1px solid rgba(255,215,0,0.2)",
        borderRadius: "16px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
        backdropFilter: "blur(12px)",
        padding: "20px",
      }}
    >
      {/* Close button */}
      <button
        onClick={dismiss}
        aria-label="Fechar"
        style={{
          position: "absolute",
          top: "12px",
          right: "12px",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          color: "var(--text-muted)",
          lineHeight: 1,
          padding: "4px",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--yellow)")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>

      {/* Icon + title */}
      <div className="flex items-center gap-2 mb-3">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ color: "var(--yellow)", flexShrink: 0 }}>
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="8.5" cy="10.5" r="1.5" fill="currentColor" />
          <circle cx="14" cy="8" r="1" fill="currentColor" />
          <circle cx="15.5" cy="14" r="1.5" fill="currentColor" />
          <circle cx="10" cy="15.5" r="1" fill="currentColor" />
          <circle cx="12" cy="12" r="1" fill="currentColor" />
        </svg>
        <span className="text-sm font-bold" style={{ color: "#fff" }}>
          Política de Cookies
        </span>
      </div>

      {/* Text */}
      <p className="text-xs leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
        Usamos cookies para melhorar sua experiência. Veja nossa{" "}
        <Link
          href="/politica-de-privacidade"
          style={{ color: "var(--yellow)", textDecoration: "underline" }}
        >
          Política de Privacidade
        </Link>
        .
      </p>

      {/* Buttons */}
      <div className="flex gap-2">
        <button
          onClick={acceptEssential}
          className="flex-1 py-2 rounded-full text-xs font-medium transition-all duration-200"
          style={{
            border: "1px solid rgba(255,215,0,0.35)",
            color: "var(--text-muted)",
            backgroundColor: "transparent",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--yellow)";
            e.currentTarget.style.color = "var(--yellow)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "rgba(255,215,0,0.35)";
            e.currentTarget.style.color = "var(--text-muted)";
          }}
        >
          Essenciais
        </button>
        <button
          onClick={accept}
          className="flex-1 py-2 rounded-full text-xs font-bold transition-all duration-200"
          style={{ backgroundColor: "var(--yellow)", color: "#000" }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          Aceitar todos
        </button>
      </div>
    </div>
  );
}
