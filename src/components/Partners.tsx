import Image from "next/image";

type Partner = { name: string; src: string; href: string | null };

const partners: Partner[] = [
  { name: "Uberpostos", src: "/parceiros/Uberpostos.webp", href: null },
  { name: "Mantiqueira Ovos", src: "/parceiros/Mantiqueira Ovos.webp", href: null },
  { name: "UBT Uberlândia Business Tower", src: "/parceiros/UBT Uberlandia Business Tower.webp", href: null },
  { name: "UMC Unidade Hospitalar", src: "/parceiros/UMC Unidade Hospitalar.webp", href: null },
];

const webEvo: Partner = { name: "WebEvo", src: "/parceiros/logo webevo.webp", href: "https://webevo.com.br" };

function LogoItem({ partner, fill }: { partner: Partner; fill?: boolean }) {
  const img = (
    <Image
      src={partner.src}
      alt={partner.name}
      width={320}
      height={160}
      className={`object-contain transition-all duration-300 hover:scale-105 h-auto md:h-32 ${fill ? "w-full" : "w-auto"}`}
    />
  );

  return partner.href ? (
    <a href={partner.href} target="_blank" rel="noopener noreferrer" title={partner.name} className={fill ? "w-full" : ""}>
      {img}
    </a>
  ) : (
    <div title={partner.name} className={fill ? "w-full" : ""}>
      {img}
    </div>
  );
}

export default function Partners() {
  return (
    <section
      className="py-20"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span
            className="text-sm font-bold uppercase tracking-widest"
            style={{ color: "var(--yellow)" }}
          >
            Quem confia em nós
          </span>
          <h2 className="text-3xl md:text-4xl font-black mt-3 mb-4">Parceiros</h2>
          <p style={{ color: "var(--text-muted)" }}>
            Empresas de referência que escolheram a AcrilUdi para sua comunicação visual.
          </p>
        </div>

        {/* Desktop: flex row */}
        <div className="hidden md:flex flex-wrap justify-center items-center gap-8">
          {partners.map((p) => <LogoItem key={p.name} partner={p} />)}
          <LogoItem partner={webEvo} />
        </div>

        {/* Mobile: grid 2 cols, 20px gap, 20px padding lateral */}
        <div
          className="grid grid-cols-2 items-center md:hidden"
          style={{ gap: "20px", padding: "0 20px" }}
        >
          {partners.map((p) => (
            <div key={p.name} className="flex justify-center items-center w-full">
              <LogoItem partner={p} fill />
            </div>
          ))}
          {/* WebEvo: linha inteira centralizada */}
          <div className="col-span-2 flex justify-center items-center">
            <div style={{ width: "calc(50% - 10px)" }} className="flex justify-center">
              <LogoItem partner={webEvo} fill />
            </div>
          </div>
        </div>

        {/* CTA Parceiro */}
        <div className="text-center mt-12">
          <a
            href="https://wa.me/5534997650505?text=Olá! Gostaria de saber mais sobre como me tornar parceiro da AcrilUdi."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-sm transition-all duration-200 hover:scale-105"
            style={{ backgroundColor: "var(--yellow)", color: "#000" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
            </svg>
            Seja nosso Parceiro
          </a>
        </div>
      </div>
    </section>
  );
}
