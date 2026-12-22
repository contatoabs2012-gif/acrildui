"use client";

import Image from "next/image";

const services: { img: string; title: string; description: string; items: string[]; whatsapp: string }[] = [
  {
    img: "/servicos/acrilicos.webp",
    title: "Acrílicos",
    description:
      "Troféus, displays, urnas e peças personalizadas em acrílico de alta qualidade. Acabamento impecável para presentear, expor ou promover.",
    items: ["Troféus personalizados", "Displays e expositores", "Urnas e caixas", "Peças sob medida"],
    whatsapp: "https://wa.me/5534997650505?text=Olá! Gostaria de um orçamento para peças em acrílico.",
  },
  {
    img: "/servicos/placas-sinalizacao.webp",
    title: "Placas e Sinalização",
    description:
      "Placas indicativas, de segurança do trabalho e sinalização profissional para ambientes internos e externos. Durabilidade e clareza visual garantidas.",
    items: ["Placas indicativas", "Segurança do trabalho", "Sinalização de trânsito", "Placas informativas"],
    whatsapp: "https://wa.me/5534997650505?text=Olá! Gostaria de um orçamento para placas e sinalização.",
  },
  {
    img: "/servicos/impressao-digital.webp",
    title: "Impressão Digital",
    description:
      "Adesivos, banners e materiais gráficos com impressão digital de alta resolução. Cores vibrantes que chamam a atenção e duram muito mais.",
    items: ["Adesivos personalizados", "Banners e faixas", "Lonas impressas", "Materiais gráficos"],
    whatsapp: "https://wa.me/5534997650505?text=Olá! Gostaria de um orçamento para impressão digital.",
  },
  {
    img: "/servicos/fachadas.webp",
    title: "Fachadas",
    description:
      "Letras caixas e fachadas que valorizam a identidade visual do seu negócio. Presença marcante na frente do seu estabelecimento.",
    items: ["Letras caixas iluminadas", "Letras caixas simples", "Fachadas comerciais", "Revestimentos"],
    whatsapp: "https://wa.me/5534997650505?text=Olá! Gostaria de um orçamento para fachada ou letras caixas.",
  },
];

export default function Services() {
  return (
    <section
      id="servicos"
      className="py-24"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span
            className="text-sm font-bold uppercase tracking-widest"
            style={{ color: "var(--yellow)" }}
          >
            O que fazemos
          </span>
          <h2 className="text-3xl md:text-4xl font-black mt-3 mb-4">
            Nossos Serviços
          </h2>
          <p className="max-w-xl mx-auto" style={{ color: "var(--text-muted)" }}>
            Soluções completas em comunicação visual para empresas, indústrias e comércio em Uberlândia e região.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl p-6 flex flex-col gap-4 group transition-all duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: "var(--bg-card)",
                border: "1px solid rgba(255,215,0,0.08)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.border = "1px solid rgba(255,215,0,0.35)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.border = "1px solid rgba(255,215,0,0.08)";
              }}
            >
              {/* Title */}
              <h3 className="text-lg font-bold">{service.title}</h3>

              {/* Imagem do serviço */}
              <div className="relative w-full rounded-xl overflow-hidden" style={{ aspectRatio: "3/2" }}>
                <Image
                  src={service.img}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              {/* Description */}
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {service.description}
              </p>

              {/* Items list */}
              <ul className="flex flex-col gap-2 mt-auto">
                {service.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: "var(--yellow)" }}
                    />
                    {item}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={service.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa mt-2 text-sm font-bold flex items-center gap-1 transition-all duration-200"
                style={{ color: "var(--yellow)" }}
              >
                Solicitar Orçamento
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
