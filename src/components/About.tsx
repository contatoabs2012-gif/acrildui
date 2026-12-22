const values = [
  {
    icon: "🏆",
    title: "Qualidade",
    description: "Materiais premium e acabamento impecável em cada projeto.",
  },
  {
    icon: "⚡",
    title: "Agilidade",
    description: "Entregamos dentro do prazo combinado, sem surpresas.",
  },
  {
    icon: "🎯",
    title: "Precisão",
    description: "Cada detalhe é pensado para que o resultado final supere expectativas.",
  },
  {
    icon: "🤝",
    title: "Parceria",
    description: "Atendimento personalizado do início ao fim do projeto.",
  },
];

export default function About() {
  return (
    <section
      id="sobre"
      className="py-24"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <span
              className="text-sm font-bold uppercase tracking-widest"
              style={{ color: "var(--yellow)" }}
            >
              Quem somos
            </span>
            <h2 className="text-3xl md:text-4xl font-black mt-3 mb-6">
              Sobre a AcrilUdi
            </h2>
            <div className="space-y-4" style={{ color: "var(--text-muted)" }}>
              <p className="text-base leading-relaxed">
                Fundada em <strong className="text-white">2007</strong> na cidade de{" "}
                <strong className="text-white">Uberlândia-MG</strong>, a AcrilUdi é uma empresa
                especializada em comunicação visual com mais de{" "}
                <strong className="text-white">17 anos de experiência</strong> no mercado.
              </p>
              <p className="text-base leading-relaxed">
                Oferecemos uma ampla gama de serviços, incluindo produção de adesivos, placas,
                banners, acrílicos e fachadas com impressão digital de alta qualidade.
                Nosso time transforma ideias em visuais impactantes.
              </p>
              <p className="text-base leading-relaxed">
                Nossa missão é ser a parceira ideal de cada cliente, entregando soluções
                personalizadas com profissionalismo, criatividade e compromisso com a satisfação.
              </p>
            </div>

            <a
              href="https://wa.me/5534997650505?text=Olá! Gostaria de conhecer mais sobre a AcrilUdi."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa inline-flex items-center gap-2 mt-8 px-7 py-3 rounded-full font-bold transition-all duration-200 hover:scale-105"
              style={{ backgroundColor: "var(--yellow)", color: "#000" }}
            >
              Fale conosco
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Right: Values grid */}
          <div className="grid grid-cols-2 gap-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl p-6"
                style={{
                  backgroundColor: "var(--bg-card)",
                  border: "1px solid rgba(255,215,0,0.08)",
                }}
              >
                <div className="text-3xl mb-3">{value.icon}</div>
                <h3 className="font-bold text-base mb-2">{value.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
