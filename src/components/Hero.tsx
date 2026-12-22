import Image from "next/image";

const BANNER_SRC = "/produtos%20e%20servicos%20feitos/banner%20servi%C3%A7os%20acriludi.webp";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      {/* Background glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 right-0 w-[600px] h-[600px] rounded-full opacity-[0.04] md:opacity-10 blur-3xl"
          style={{ backgroundColor: "var(--yellow)" }}
        />
        <div
          className="absolute bottom-0 -left-40 w-80 h-80 rounded-full opacity-[0.02] md:opacity-5 blur-3xl"
          style={{ backgroundColor: "var(--yellow)" }}
        />
        {/* Acrylic facet pattern + light highlight */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            {/* Triangular facet mesh — lembra cristal/acrílico lapidado */}
            <pattern id="facet" x="0" y="0" width="60" height="51.96" patternUnits="userSpaceOnUse">
              {/* horizontais */}
              <line x1="0" y1="0" x2="60" y2="0" stroke="#FFD700" strokeWidth="0.6" />
              <line x1="0" y1="51.96" x2="60" y2="51.96" stroke="#FFD700" strokeWidth="0.6" />
              {/* diagonais formando triângulos equiláteros */}
              <line x1="0" y1="0" x2="30" y2="51.96" stroke="#FFD700" strokeWidth="0.6" />
              <line x1="60" y1="0" x2="30" y2="51.96" stroke="#FFD700" strokeWidth="0.6" />
              <line x1="30" y1="0" x2="0" y2="51.96" stroke="#FFD700" strokeWidth="0.6" />
              <line x1="30" y1="0" x2="60" y2="51.96" stroke="#FFD700" strokeWidth="0.6" />
            </pattern>
            <radialGradient id="facet-fade" cx="50%" cy="50%" r="75%">
              <stop offset="0%" stopColor="white" stopOpacity="0.015" />
              <stop offset="55%" stopColor="white" stopOpacity="0.05" />
              <stop offset="100%" stopColor="white" stopOpacity="0.11" />
            </radialGradient>
            <mask id="facet-mask">
              <rect width="100%" height="100%" fill="url(#facet-fade)" />
            </mask>
            {/* Feixe diagonal de luz — reflexo de acrílico */}
            <linearGradient id="shine-a" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFD700" stopOpacity="0" />
              <stop offset="40%" stopColor="#FFD700" stopOpacity="0" />
              <stop offset="50%" stopColor="#FFD700" stopOpacity="0.09" />
              <stop offset="60%" stopColor="#FFD700" stopOpacity="0" />
              <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="shine-b" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="68%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="73%" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="78%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* facetas */}
          <rect width="100%" height="100%" fill="url(#facet)" mask="url(#facet-mask)" />
          {/* reflexos diagonais */}
          <rect width="100%" height="100%" fill="url(#shine-a)" />
          <rect width="100%" height="100%" fill="url(#shine-b)" />
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:py-0 md:min-h-screen md:flex md:items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">

          {/* LEFT: Text content */}
          <div>
            {/* Badge — oculto no mobile */}
            <div
              className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full mb-4 md:mb-6 border"
              style={{ borderColor: "rgba(255,215,0,0.3)", backgroundColor: "rgba(255,215,0,0.08)" }}
            >
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "var(--yellow)" }} />
              <span className="text-xs md:text-sm font-medium" style={{ color: "var(--yellow)" }}>
                Desde 2007 em Uberlândia-MG
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black leading-[1.1] mb-4 md:mb-6">
              Comunicação Visual{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #FFD700, #FFC200)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                que Transforma
              </span>{" "}
              Ideias em Impacto
            </h1>

            {/* MOBILE ONLY: Banner image abaixo da headline */}
            <div className="lg:hidden relative w-full mb-5">
              <Image
                src={BANNER_SRC}
                alt="Serviços AcrilUdi – Placas, Impressão Digital, Acrílicos e Fachadas"
                width={640}
                height={421}
                className="w-full h-auto"
                sizes="100vw"
                priority
              />
              {/* Selo flutuante mobile */}
              <div
                className="absolute -top-3 -right-1 flex flex-col items-center justify-center w-20 h-20 rounded-full pointer-events-none select-none"
                style={{
                  border: "2px dashed rgba(255,215,0,0.6)",
                  color: "var(--yellow)",
                  transform: "rotate(-8deg)",
                  backgroundColor: "rgba(15,15,15,0.55)",
                  backdropFilter: "blur(2px)",
                }}
              >
                <span className="text-[9px] uppercase tracking-wider opacity-80">desde</span>
                <span className="text-base font-black leading-none">2007</span>
                <span className="text-[8px] uppercase tracking-wider mt-0.5 opacity-80">+17 anos</span>
              </div>
            </div>

            {/* Subheadline */}
            <p className="text-sm md:text-xl mb-5 md:mb-10 max-w-lg" style={{ color: "var(--text-muted)" }}>
              Placas, adesivos, impressão digital, acrílicos e fachadas.
              Qualidade e precisão para destacar o seu negócio.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <a
                href="https://wa.me/5534997650505?text=Olá! Gostaria de um orçamento."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa inline-flex items-center justify-center gap-3 px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-sm md:text-base transition-all duration-200 hover:scale-105"
                style={{ backgroundColor: "var(--yellow)", color: "#000" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Solicitar Orçamento
              </a>
              <a
                href="#servicos"
                className="inline-flex items-center justify-center gap-2 px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-sm md:text-base border transition-all duration-200 hover:scale-105"
                style={{ borderColor: "rgba(255,215,0,0.4)", color: "var(--yellow)" }}
              >
                Ver Serviços
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17l9.2-9.2M17 17V7H7" />
                </svg>
              </a>
            </div>

            {/* Gatilhos de confiança */}
            <div className="flex flex-wrap gap-4 mt-5">
              {["Orçamento gratuito", "Resposta em até 2h", "Desde 2007"].map((t) => (
                <span key={t} className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ color: "var(--yellow)" }}>
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {t}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-8 md:mt-14 flex flex-wrap gap-5 md:gap-8">
              {[
                { value: "17+", label: "Anos de experiência" },
                { value: "500+", label: "Clientes atendidos" },
                { value: "100%", label: "Compromisso com qualidade" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl md:text-3xl font-black" style={{ color: "var(--yellow)" }}>
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Banner image — hidden on mobile (já aparece no topo) */}
          <div className="hidden lg:flex items-center justify-start">
            <div className="relative w-full max-w-xl xl:max-w-2xl">
              {/* Imagem com perspectiva — cresce pra direita naturalmente via max-w maior */}
              <div
                style={{
                  transform: "perspective(1600px) rotateY(-9deg) rotateX(3deg)",
                  transformOrigin: "left center",
                  filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.55)) drop-shadow(0 0 40px rgba(255,215,0,0.08))",
                }}
              >
                <Image
                  src={BANNER_SRC}
                  alt="Serviços AcrilUdi – Placas, Impressão Digital, Acrílicos e Fachadas"
                  width={640}
                  height={421}
                  className="w-full h-auto"
                  sizes="(max-width: 1024px) 0px, 42rem"
                  priority
                />
              </div>

              {/* Selo flutuante */}
              <div
                className="absolute -top-6 -right-2 z-10 flex flex-col items-center justify-center w-24 h-24 rounded-full pointer-events-none select-none"
                style={{
                  border: "2px dashed rgba(255,215,0,0.55)",
                  color: "var(--yellow)",
                  transform: "rotate(-8deg)",
                  backgroundColor: "rgba(15,15,15,0.35)",
                  backdropFilter: "blur(2px)",
                }}
              >
                <span className="text-[11px] uppercase tracking-wider opacity-80">desde</span>
                <span className="text-xl font-black leading-none">2007</span>
                <span className="text-[10px] uppercase tracking-wider mt-0.5 opacity-80">+17 anos</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>Role para baixo</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--yellow)" }}>
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
