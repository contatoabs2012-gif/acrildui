"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";

const BASE = "/produtos%20e%20servicos%20feitos";

type Category = "Todos" | "Acrílicos" | "Letras Caixas" | "Placas" | "Troféus";

const items: { src: string; label: string; category: Exclude<Category, "Todos"> }[] = [
  // Acrílicos
  { src: `${BASE}/bandeija em acrilico crsital 01.webp`, label: "Bandeja em Acrílico", category: "Acrílicos" },
  { src: `${BASE}/bandeija em acrilico crsital 02.webp`, label: "Bandeja em Acrílico", category: "Acrílicos" },
  { src: `${BASE}/display pix.webp`, label: "Display Pix", category: "Acrílicos" },
  { src: `${BASE}/display pix 02.webp`, label: "Display Pix", category: "Acrílicos" },
  { src: `${BASE}/display pix 03.webp`, label: "Display Pix", category: "Acrílicos" },
  { src: `${BASE}/display pix 04.webp`, label: "Display Pix", category: "Acrílicos" },
  { src: `${BASE}/porta marqueti.webp`, label: "Porta Marqueti", category: "Acrílicos" },
  { src: `${BASE}/urna acrilica.webp`, label: "Urna Acrílica", category: "Acrílicos" },
  { src: `${BASE}/urna viver.webp`, label: "Urna Viver", category: "Acrílicos" },

  // Troféus
  { src: `${BASE}/trofeus airton senna.webp`, label: "Troféus Airton Senna", category: "Troféus" },
  { src: `${BASE}/trofeus airton senna varios.webp`, label: "Troféus Airton Senna", category: "Troféus" },
  { src: `${BASE}/trofeus dinossauros.webp`, label: "Troféus Dinossauros", category: "Troféus" },

  // Letras Caixas
  { src: `${BASE}/letra caixa aroma touch.webp`, label: "Letra Caixa – Aroma Touch", category: "Letras Caixas" },
  { src: `${BASE}/letra caixa aroma touch 02.webp`, label: "Letra Caixa – Aroma Touch", category: "Letras Caixas" },
  { src: `${BASE}/letra caixa aroma touch 03.webp`, label: "Letra Caixa – Aroma Touch", category: "Letras Caixas" },
  { src: `${BASE}/letra caixa centro pedagogico.webp`, label: "Letra Caixa – Centro Pedagógico", category: "Letras Caixas" },
  { src: `${BASE}/letra caixa centro pedagogico 2.webp`, label: "Letra Caixa – Centro Pedagógico", category: "Letras Caixas" },
  { src: `${BASE}/letra caixa hospital do coracao (1).webp`, label: "Letra Caixa – Hospital do Coração", category: "Letras Caixas" },
  { src: `${BASE}/letra caixa panificadoras.webp`, label: "Letra Caixa – Panificadora", category: "Letras Caixas" },
  { src: `${BASE}/letra caixa sicoob.webp`, label: "Letra Caixa – Sicoob", category: "Letras Caixas" },
  { src: `${BASE}/letra caixa uniodonto.webp`, label: "Letra Caixa – Uniodonto", category: "Letras Caixas" },
  { src: `${BASE}/letras caixa mamado.webp`, label: "Letras Caixa – Mamado", category: "Letras Caixas" },
  { src: `${BASE}/letreiro braspress.webp`, label: "Letreiro – Braspress", category: "Letras Caixas" },
  { src: `${BASE}/letreiro braspess 02.webp`, label: "Letreiro – Braspress", category: "Letras Caixas" },
  { src: `${BASE}/letreiro braspess 03.webp`, label: "Letreiro – Braspress", category: "Letras Caixas" },
  { src: `${BASE}/vivamos.webp`, label: "Letreiro – Vivamos", category: "Letras Caixas" },

  // Placas
  { src: `${BASE}/placas-sinalizacao.webp`, label: "Placas e Sinalização", category: "Placas" },
  { src: `${BASE}/placa de identificação de ambientes.webp`, label: "Placa de Identificação", category: "Placas" },
  { src: `${BASE}/painel de preços de combustível.webp`, label: "Painel de Preços de Combustível", category: "Placas" },
];

const categories: Category[] = ["Todos", "Acrílicos", "Letras Caixas", "Troféus", "Placas"];

const GAP_PX = 12; // corresponde a gap-3

type Lightbox = { src: string; label: string; category: string } | null;

export default function Portfolio() {
  const [active, setActive] = useState<Category>("Todos");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightbox, setLightbox] = useState<Lightbox>(null);
  const [showAllMobile, setShowAllMobile] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const filtered = active === "Todos" ? items : items.filter((i) => i.category === active);

  // Reset ao trocar de categoria
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (scroller) scroller.scrollLeft = 0;
    setCurrentIndex(0);
    setShowAllMobile(false);
  }, [active]);

  // Rolagem automática lenta
  useEffect(() => {
    if (isPaused) return;
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const id = setInterval(() => {
      const first = scroller.firstElementChild as HTMLElement | null;
      if (!first) return;
      const step = first.clientWidth + GAP_PX;
      const maxScroll = scroller.scrollWidth - scroller.clientWidth;

      if (scroller.scrollLeft + step >= maxScroll - 1) {
        scroller.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        scroller.scrollBy({ left: step, behavior: "smooth" });
      }
    }, 4000);

    return () => clearInterval(id);
  }, [isPaused, filtered.length]);

  // Atualiza o índice ativo conforme a rolagem
  const handleScroll = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const first = scroller.firstElementChild as HTMLElement | null;
    if (!first) return;
    const step = first.clientWidth + GAP_PX;
    const idx = Math.round(scroller.scrollLeft / step);
    setCurrentIndex(idx);
  }, []);

  const pause = () => setIsPaused(true);

  const scrollByCard = (dir: number) => {
    pause();
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const first = scroller.firstElementChild as HTMLElement | null;
    if (!first) return;
    const step = first.clientWidth + GAP_PX;
    scroller.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const goTo = (idx: number) => {
    pause();
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const first = scroller.firstElementChild as HTMLElement | null;
    if (!first) return;
    const step = first.clientWidth + GAP_PX;
    scroller.scrollTo({ left: idx * step, behavior: "smooth" });
  };

  return (
    <section
      id="portfolio"
      className="py-24"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-sm font-bold uppercase tracking-widest" style={{ color: "var(--yellow)" }}>
            Nossos trabalhos
          </span>
          <h2 className="text-3xl md:text-4xl font-black mt-3 mb-4">Portfólio</h2>
          <p className="max-w-xl mx-auto" style={{ color: "var(--text-muted)" }}>
            Cada projeto é único. Confira alguns dos trabalhos realizados pela nossa equipe.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="px-5 py-2 rounded-full text-sm font-bold transition-all duration-200"
              style={{
                backgroundColor: active === cat ? "var(--yellow)" : "rgba(255,215,0,0.08)",
                color: active === cat ? "#000" : "var(--text-muted)",
                border: active === cat ? "1px solid var(--yellow)" : "1px solid rgba(255,215,0,0.15)",
              }}
            >
              {cat}
              <span className="ml-1.5 text-xs opacity-70">
                {cat === "Todos" ? items.length : items.filter((i) => i.category === cat).length}
              </span>
            </button>
          ))}
        </div>

        {/* MOBILE: grid 2 colunas com "Ver mais" */}
        <div className="sm:hidden">
          <div className="grid grid-cols-2 gap-3">
            {(showAllMobile ? filtered : filtered.slice(0, 8)).map((item, i) => (
              <button
                key={`mob-${item.src}-${i}`}
                onClick={() => setLightbox({ src: item.src, label: item.label, category: item.category })}
                className="relative rounded-xl overflow-hidden group focus:outline-none"
                style={{ aspectRatio: "1" }}
              >
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="50vw"
                />
                <div
                  className="absolute inset-0 flex flex-col justify-end p-2 opacity-0 group-hover:opacity-100 active:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)" }}
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider mb-0.5" style={{ color: "var(--yellow)" }}>
                    {item.category}
                  </span>
                  <span className="text-xs font-bold text-white leading-tight">{item.label}</span>
                </div>
                {/* ícone lupa */}
                <div className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 active:opacity-100 transition-opacity"
                  style={{ backgroundColor: "rgba(0,0,0,0.55)" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
          {/* Botão Ver mais / Ver menos */}
          {filtered.length > 8 && (
            <div className="flex justify-center mt-6">
              <button
                onClick={() => setShowAllMobile((v) => !v)}
                className="px-8 py-3 rounded-full text-sm font-bold transition-all duration-200"
                style={{
                  backgroundColor: showAllMobile ? "transparent" : "var(--yellow)",
                  color: showAllMobile ? "var(--text-muted)" : "#000",
                  border: showAllMobile ? "1px solid rgba(255,215,0,0.35)" : "none",
                }}
              >
                {showAllMobile
                  ? "Ver menos"
                  : `Ver mais ${filtered.length - 8} fotos`}
              </button>
            </div>
          )}
        </div>

        {/* DESKTOP/TABLET: carrossel */}
        <div className="relative hidden sm:block">
          <div
            ref={scrollerRef}
            onScroll={handleScroll}
            onMouseEnter={pause}
            onTouchStart={pause}
            onWheel={pause}
            className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: "none", scrollBehavior: "smooth" }}
          >
            {filtered.map((item, i) => (
              <button
                key={`desk-${item.src}-${i}`}
                onClick={() => setLightbox({ src: item.src, label: item.label, category: item.category })}
                className="relative rounded-xl overflow-hidden group flex-shrink-0 snap-start focus:outline-none sm:w-[calc(33.333%-8px)] lg:w-[calc(25%-9px)]"
                style={{ aspectRatio: "1" }}
              >
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 1024px) 33vw, 25vw"
                />
                <div
                  className="absolute inset-0 flex flex-col justify-end p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)" }}
                >
                  <span className="text-xs font-bold uppercase tracking-wider mb-0.5" style={{ color: "var(--yellow)" }}>
                    {item.category}
                  </span>
                  <span className="text-sm font-bold text-white leading-tight">{item.label}</span>
                </div>
                <div className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: "rgba(0,0,0,0.55)" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
                  </svg>
                </div>
              </button>
            ))}
          </div>

          <button onClick={() => scrollByCard(-1)} aria-label="Anterior"
            className="absolute -left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
            style={{ backgroundColor: "rgba(15,15,15,0.85)", border: "1px solid rgba(255,215,0,0.4)", color: "var(--yellow)", backdropFilter: "blur(6px)" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button onClick={() => scrollByCard(1)} aria-label="Próximo"
            className="absolute -right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
            style={{ backgroundColor: "rgba(15,15,15,0.85)", border: "1px solid rgba(255,215,0,0.4)", color: "var(--yellow)", backdropFilter: "blur(6px)" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* Dots — só no desktop */}
        <div className="hidden sm:flex justify-center flex-wrap gap-2 mt-6">
          {filtered.map((_, i) => (
            <button key={i} onClick={() => goTo(i)} aria-label={`Ir para item ${i + 1}`}
              className="rounded-full transition-all duration-300"
              style={{ width: i === currentIndex ? "24px" : "8px", height: "8px",
                backgroundColor: i === currentIndex ? "var(--yellow)" : "rgba(255,215,0,0.25)" }} />
          ))}
        </div>

        {/* Lightbox */}
        {lightbox && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(0,0,0,0.92)" }}
            onClick={() => setLightbox(null)}
          >
            <div className="relative max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-10 right-0 text-white opacity-70 hover:opacity-100 transition-opacity"
                aria-label="Fechar"
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
              <Image
                src={lightbox.src}
                alt={lightbox.label}
                width={900}
                height={900}
                className="w-full h-auto rounded-xl object-contain"
                style={{ maxHeight: "80vh" }}
              />
              <div className="mt-3 flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--yellow)" }}>
                  {lightbox.category}
                </span>
                <span className="text-white text-xs opacity-60">—</span>
                <span className="text-white text-sm font-semibold">{lightbox.label}</span>
              </div>
            </div>
          </div>
        )}

        {/* CTA após portfólio */}
        <div
          className="mt-14 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{
            backgroundColor: "var(--bg-card)",
            border: "1px solid rgba(255,215,0,0.18)",
          }}
        >
          <div>
            <h3 className="text-xl md:text-2xl font-black mb-2">Gostou do que viu?</h3>
            <p style={{ color: "var(--text-muted)" }} className="text-sm md:text-base">
              Solicite um orçamento gratuito e receba uma proposta personalizada para o seu negócio.
            </p>
            {/* Gatilho de confiança */}
            <div className="flex flex-wrap gap-4 mt-4">
              {["Orçamento gratuito", "Resposta em até 2h", "+500 projetos entregues"].map((t) => (
                <span key={t} className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: "var(--yellow)" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <a
            href="https://wa.me/5534997650505?text=Olá! Vi o portfólio da AcrilUdi e gostaria de solicitar um orçamento."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa flex-shrink-0 inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-base transition-all duration-200 hover:scale-105 whitespace-nowrap"
            style={{ backgroundColor: "var(--yellow)", color: "#000" }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Solicitar Orçamento
          </a>
        </div>
      </div>
    </section>
  );
}
