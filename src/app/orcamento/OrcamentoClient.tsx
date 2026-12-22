"use client";

import { useState } from "react";
import { trackWhatsApp } from "@/components/GoogleAds";
import PageLayout from "@/components/PageLayout";

const services = [
  "Fachadas e Letras Caixas",
  "Placas e Sinalização",
  "Impressão Digital",
  "Acrílicos Personalizados",
  "Outro",
];

const prazos = [
  "Sem urgência",
  "Em até 1 semana",
  "Em até 15 dias",
  "Em até 30 dias",
];

export default function OrcamentoClient() {
  const [form, setForm] = useState({
    nome: "",
    whatsapp: "",
    email: "",
    servico: "",
    descricao: "",
    prazo: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const msg =
      `Olá! Gostaria de um orçamento.\n\n` +
      `*Nome:* ${form.nome}\n` +
      `*WhatsApp:* ${form.whatsapp}\n` +
      (form.email ? `*E-mail:* ${form.email}\n` : "") +
      (form.servico ? `*Serviço:* ${form.servico}\n` : "") +
      `*Prazo desejado:* ${form.prazo || "Não informado"}\n\n` +
      `*Descrição:*\n${form.descricao}`;
    const url = `https://wa.me/5534997650505?text=${encodeURIComponent(msg)}`;
    trackWhatsApp();
    window.open(url, "_blank");
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "8px",
    border: "1px solid rgba(255,215,0,0.2)",
    backgroundColor: "var(--bg-card)",
    color: "#fff",
    fontSize: "14px",
    outline: "none",
    transition: "border-color 0.2s",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "13px",
    fontWeight: 600,
    marginBottom: "6px",
    color: "var(--text-muted)",
  };

  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        {/* Header */}
        <div className="mb-12">
          <h1
            className="text-3xl md:text-4xl lg:text-5xl font-black mb-4"
            style={{ color: "#fff" }}
          >
            Solicitar{" "}
            <span style={{ color: "var(--yellow)" }}>Orçamento</span>
          </h1>
          <p className="text-base md:text-lg max-w-xl" style={{ color: "var(--text-muted)" }}>
            Preencha o formulário abaixo e envie seu pedido de orçamento pelo WhatsApp.
            Orçamento 100% gratuito e sem compromisso.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form — 3 cols */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label style={labelStyle}>Nome completo *</label>
                  <input
                    type="text"
                    name="nome"
                    required
                    value={form.nome}
                    onChange={handleChange}
                    placeholder="Seu nome"
                    style={inputStyle}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--yellow)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,215,0,0.2)")}
                  />
                </div>
                <div>
                  <label style={labelStyle}>WhatsApp *</label>
                  <input
                    type="tel"
                    name="whatsapp"
                    required
                    value={form.whatsapp}
                    onChange={handleChange}
                    placeholder="(34) 9xxxx-xxxx"
                    style={inputStyle}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--yellow)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,215,0,0.2)")}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>E-mail (opcional)</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  style={inputStyle}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "var(--yellow)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,215,0,0.2)")}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label style={labelStyle}>Serviço de interesse</label>
                  <select
                    name="servico"
                    value={form.servico}
                    onChange={handleChange}
                    style={inputStyle}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--yellow)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,215,0,0.2)")}
                  >
                    <option value="" style={{ backgroundColor: "#1a1a1a" }}>
                      Selecione...
                    </option>
                    {services.map((s) => (
                      <option key={s} value={s} style={{ backgroundColor: "#1a1a1a" }}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Prazo desejado</label>
                  <select
                    name="prazo"
                    value={form.prazo}
                    onChange={handleChange}
                    style={inputStyle}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--yellow)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,215,0,0.2)")}
                  >
                    <option value="" style={{ backgroundColor: "#1a1a1a" }}>
                      Selecione...
                    </option>
                    {prazos.map((p) => (
                      <option key={p} value={p} style={{ backgroundColor: "#1a1a1a" }}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label style={labelStyle}>Descrição do projeto *</label>
                <textarea
                  name="descricao"
                  required
                  rows={5}
                  value={form.descricao}
                  onChange={handleChange}
                  placeholder="Descreva o que você precisa..."
                  style={{ ...inputStyle, resize: "vertical" }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "var(--yellow)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,215,0,0.2)")}
                />
              </div>

              <button
                type="submit"
                className="btn-wa flex items-center justify-center gap-3 w-full py-4 rounded-full font-black text-base transition-all duration-200"
                style={{ backgroundColor: "var(--yellow)", color: "#000" }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Enviar pelo WhatsApp
              </button>
            </form>
          </div>

          {/* Sidebar — 2 cols */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Contact cards */}
            <div className="rounded-xl p-6" style={{ backgroundColor: "var(--bg-card)", border: "1px solid rgba(255,215,0,0.1)" }}>
              <h3 className="font-bold text-base mb-5" style={{ color: "var(--yellow)" }}>
                Fale diretamente conosco
              </h3>
              <div className="flex flex-col gap-4">
                <a
                  href="https://wa.me/5534997650505"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-wa flex items-center gap-3 text-sm transition-colors"
                  style={{ color: "var(--text-muted)" }}
                >
                  <span
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "rgba(255,215,0,0.1)", color: "var(--yellow)" }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </span>
                  <div>
                    <div className="font-medium" style={{ color: "#fff" }}>WhatsApp</div>
                    <div>(34) 99765-0505</div>
                  </div>
                </a>

                <a
                  href="tel:+5534997650505"
                  className="flex items-center gap-3 text-sm transition-colors"
                  style={{ color: "var(--text-muted)" }}
                >
                  <span
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "rgba(255,215,0,0.1)", color: "var(--yellow)" }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 010 1.18C-.01.69.29.21.77.07A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z" />
                    </svg>
                  </span>
                  <div>
                    <div className="font-medium" style={{ color: "#fff" }}>Telefone</div>
                    <div>(34) 99765-0505</div>
                  </div>
                </a>

                <a
                  href="mailto:acriludi@acriludi.com.br"
                  className="flex items-center gap-3 text-sm transition-colors"
                  style={{ color: "var(--text-muted)" }}
                >
                  <span
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "rgba(255,215,0,0.1)", color: "var(--yellow)" }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </span>
                  <div>
                    <div className="font-medium" style={{ color: "#fff" }}>E-mail</div>
                    <div>acriludi@acriludi.com.br</div>
                  </div>
                </a>

                <div className="flex items-center gap-3 text-sm" style={{ color: "var(--text-muted)" }}>
                  <span
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "rgba(255,215,0,0.1)", color: "var(--yellow)" }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div>
                    <div className="font-medium" style={{ color: "#fff" }}>Endereço</div>
                    <div>Av. Dom Pedro II, 705 – Alto Umuarama – Uberlândia-MG</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust badges */}
            <div className="rounded-xl p-6" style={{ backgroundColor: "var(--bg-card)", border: "1px solid rgba(255,215,0,0.1)" }}>
              <h3 className="font-bold text-base mb-4" style={{ color: "var(--yellow)" }}>
                Por que escolher a AcrilUdi?
              </h3>
              <div className="flex flex-col gap-3">
                {[
                  { icon: "✓", text: "Orçamento 100% gratuito" },
                  { icon: "✓", text: "Orçamento sem compromisso" },
                  { icon: "✓", text: "+17 anos de experiência" },
                  { icon: "✓", text: "Produção e instalação" },
                  { icon: "✓", text: "Atendimento em Uberlândia e região" },
                ].map(({ icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                    <span style={{ color: "var(--yellow)", fontWeight: 700 }}>{icon}</span>
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
