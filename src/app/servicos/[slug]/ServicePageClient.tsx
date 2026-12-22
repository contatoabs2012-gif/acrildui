"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import { services } from "./serviceData";

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        borderBottom: "1px solid rgba(255,215,0,0.1)",
        backgroundColor: open ? "rgba(255,215,0,0.04)" : "transparent",
        transition: "background-color 0.2s",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-6 py-4 flex items-center justify-between gap-4"
      >
        <span className="font-medium text-sm md:text-base" style={{ color: "#fff" }}>
          {q}
        </span>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          style={{
            color: "var(--yellow)",
            flexShrink: 0,
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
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
      {open && (
        <div className="px-6 pb-4">
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {a}
          </p>
        </div>
      )}
    </div>
  );
}

export default function ServicePageClient({ slug }: { slug: string }) {
  const service = services[slug];
  if (!service) notFound();

  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-10" style={{ color: "var(--text-muted)" }}>
          <Link href="/" style={{ color: "var(--text-muted)" }} className="hover:text-yellow-400 transition-colors">
            Início
          </Link>
          <span style={{ color: "rgba(255,215,0,0.4)" }}>›</span>
          <Link href="/#servicos" style={{ color: "var(--text-muted)" }} className="hover:text-yellow-400 transition-colors">
            Serviços
          </Link>
          <span style={{ color: "rgba(255,215,0,0.4)" }}>›</span>
          <span style={{ color: "var(--yellow)" }}>{service.title}</span>
        </nav>

        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left */}
          <div>
            <h1
              className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 leading-tight"
              style={{ color: "#fff" }}
            >
              {service.title}
            </h1>
            <p
              className="text-lg md:text-xl font-medium mb-4"
              style={{ color: "var(--yellow)" }}
            >
              {service.subtitle}
            </p>
            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: "var(--text-muted)" }}
            >
              {service.description}
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 mb-8">
              {["Orçamento gratuito", "Resposta em até 2h", "+17 anos"].map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold"
                  style={{
                    backgroundColor: "rgba(255,215,0,0.12)",
                    color: "var(--yellow)",
                    border: "1px solid rgba(255,215,0,0.2)",
                  }}
                >
                  {badge}
                </span>
              ))}
            </div>

            <a
              href={service.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base transition-all duration-200"
              style={{ backgroundColor: "var(--yellow)", color: "#000" }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Solicitar Orçamento
            </a>
          </div>

          {/* Right – image */}
          <div className="relative">
            <div
              style={{
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 0 40px rgba(255,215,0,0.15), 0 0 0 1px rgba(255,215,0,0.2)",
              }}
            >
              <Image
                src={service.image}
                alt={service.title}
                width={640}
                height={420}
                className="w-full object-cover"
                style={{ display: "block", maxHeight: "420px" }}
              />
            </div>
          </div>
        </div>

        {/* Items section */}
        <section className="mb-20">
          <h2
            className="text-2xl md:text-3xl font-bold mb-8"
            style={{ color: "#fff" }}
          >
            O que incluímos
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.items.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 px-5 py-4 rounded-xl"
                style={{
                  backgroundColor: "var(--bg-card)",
                  border: "1px solid rgba(255,215,0,0.1)",
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: "var(--yellow)",
                    flexShrink: 0,
                  }}
                />
                <span className="text-sm font-medium" style={{ color: "#fff" }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ section */}
        <section className="mb-20">
          <h2
            className="text-2xl md:text-3xl font-bold mb-8"
            style={{ color: "#fff" }}
          >
            Perguntas Frequentes
          </h2>
          <div
            style={{
              borderRadius: "12px",
              border: "1px solid rgba(255,215,0,0.15)",
              overflow: "hidden",
              backgroundColor: "var(--bg-card)",
            }}
          >
            {service.faqs.map((faq) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section
          className="rounded-2xl p-8 md:p-12 text-center"
          style={{
            backgroundColor: "var(--bg-card)",
            border: "1px solid rgba(255,215,0,0.15)",
          }}
        >
          <h2
            className="text-2xl md:text-3xl font-black mb-4"
            style={{ color: "#fff" }}
          >
            Pronto para começar?
          </h2>
          <p className="text-base mb-8 max-w-md mx-auto" style={{ color: "var(--text-muted)" }}>
            Entre em contato agora mesmo e receba um orçamento gratuito para o seu projeto.
          </p>
          <a
            href={service.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa inline-flex items-center gap-2 px-10 py-4 rounded-full font-black text-lg transition-all duration-200"
            style={{ backgroundColor: "var(--yellow)", color: "#000" }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Solicitar Orçamento Grátis
          </a>
        </section>
      </div>
    </PageLayout>
  );
}
