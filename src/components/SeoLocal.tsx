const services = [
  "Placas indicativas e de segurança",
  "Impressão digital em adesivos e banners",
  "Letras caixas iluminadas e simples",
  "Fachadas comerciais",
  "Troféus e displays em acrílico",
  "Sinalização de trânsito",
  "Urnas e peças em acrílico",
  "Letreiros e painéis",
];

const cities = [
  "Uberlândia", "Uberaba", "Araguari", "Patos de Minas",
  "Ituiutaba", "Monte Alegre de Minas", "Tupaciguara", "Centralina",
  "E região",
];

export default function SeoLocal() {
  return (
    <section
      aria-label="Comunicação Visual em Uberlândia e Região"
      className="py-16 border-t"
      style={{
        backgroundColor: "var(--bg-primary)",
        borderColor: "rgba(255,215,0,0.07)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Bloco principal */}
          <div className="md:col-span-2">
            <h2 className="text-xl font-black mb-3">
              Comunicação Visual em Uberlândia-MG
            </h2>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
              A <strong className="text-white">AcrilUdi</strong> é referência em <strong className="text-white">comunicação visual em Uberlândia</strong> há mais de 17 anos.
              Atendemos empresas, indústrias e comércios com soluções completas: <strong className="text-white">placas de sinalização</strong>, <strong className="text-white">impressão digital</strong>,{" "}
              <strong className="text-white">letras caixas</strong>, <strong className="text-white">fachadas comerciais</strong> e <strong className="text-white">acrílicos personalizados</strong>.
            </p>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-muted)" }}>
              Localizada na Av. Dom Pedro II, 705 – Alto Umuarama – Uberlândia/MG, nossa equipe atende com agilidade toda a região do Triângulo Mineiro e Alto Paranaíba.
              Se você busca <strong className="text-white">comunicação visual de qualidade em Uberlândia</strong>, entre em contato e solicite seu orçamento sem compromisso.
            </p>

            {/* Serviços em grid */}
            <h3 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "var(--yellow)" }}>
              Serviços disponíveis
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {services.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--yellow)" }} />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Cidades atendidas */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "var(--yellow)" }}>
              Cidades atendidas
            </h3>
            <ul className="flex flex-col gap-1.5 mb-8">
              {cities.map((c) => (
                <li key={c} className="flex items-center gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--yellow)" }} />
                  {c}
                </li>
              ))}
            </ul>

            <h3 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "var(--yellow)" }}>
              Localização
            </h3>
            <address className="not-italic text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Av. Dom Pedro II, 705<br />
              Alto Umuarama – Uberlândia – MG<br />
              CEP: 38405-280<br />
              <a
                href="tel:+5534997650505"
                className="mt-2 inline-block transition-colors duration-200 hover:text-yellow-400"
                style={{ color: "var(--text-muted)" }}
              >
                (34) 99765-0505
              </a>
            </address>
          </div>

        </div>
      </div>
    </section>
  );
}
