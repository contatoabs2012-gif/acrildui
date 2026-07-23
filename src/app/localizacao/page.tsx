import { Metadata } from "next";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";

export const metadata: Metadata = {
  title: "Onde Estamos | AcrilUdi – Comunicação Visual em Uberlândia-MG",
  description:
    "AcrilUdi localizada na Av. Dom Pedro II, 705 – Alto Umuarama, Uberlândia-MG. Especialistas em placas, fachadas, adesivos e acrílicos. Visite-nos ou solicite orçamento pelo WhatsApp.",
  keywords:
    "AcrilUdi endereço, comunicação visual Alto Umuarama, placas Uberlândia, fachada comercial Uberlândia, onde fica AcrilUdi, Av Dom Pedro II Uberlândia",
  alternates: {
    canonical: "https://acriludi.com.br/localizacao",
  },
  openGraph: {
    title: "Onde Estamos | AcrilUdi – Comunicação Visual em Uberlândia-MG",
    description:
      "Visite a AcrilUdi na Av. Dom Pedro II, 705 – Alto Umuarama, Uberlândia-MG. Mais de 17 anos fazendo comunicação visual com qualidade.",
    url: "https://acriludi.com.br/localizacao",
    siteName: "AcrilUdi",
    locale: "pt_BR",
    type: "website",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Início", "item": "https://acriludi.com.br" },
    { "@type": "ListItem", "position": 2, "name": "Localização", "item": "https://acriludi.com.br/localizacao" },
  ],
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://acriludi.com.br#localbusiness",
  "name": "AcrilUdi – Serviços e Comunicação Visual",
  "description": "Especialistas em comunicação visual desde 2007. Placas, adesivos, impressão digital, acrílicos, fachadas e letras caixas em Uberlândia-MG.",
  "url": "https://acriludi.com.br",
  "telephone": "+55-34-99765-0505",
  "email": "acriludi@acriludi.com.br",
  "image": "https://acriludi.com.br/logo-acriludi.svg",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Av. Dom Pedro II, 705",
    "addressLocality": "Uberlândia",
    "addressRegion": "MG",
    "postalCode": "38405-280",
    "addressCountry": "BR",
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -18.887955,
    "longitude": -48.242565,
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "08:00",
      "closes": "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Saturday"],
      "opens": "08:00",
      "closes": "12:00",
    },
  ],
  "areaServed": [
    "Uberlândia", "Uberaba", "Araguari", "Patos de Minas",
    "Ituiutaba", "Monte Alegre de Minas", "Tupaciguara", "Centralina",
  ],
  "hasMap": "https://maps.google.com/?q=Av.+Dom+Pedro+II,+705+Alto+Umuarama+Uberlândia+MG",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Onde fica a AcrilUdi em Uberlândia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A AcrilUdi está localizada na Av. Dom Pedro II, 705 – Bairro Alto Umuarama, Uberlândia-MG, CEP 38405-280.",
      },
    },
    {
      "@type": "Question",
      "name": "Qual o horário de funcionamento da AcrilUdi?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Atendemos de segunda a sexta das 08h às 18h e aos sábados das 08h às 12h.",
      },
    },
    {
      "@type": "Question",
      "name": "A AcrilUdi atende outras cidades além de Uberlândia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sim! Atendemos toda a região do Triângulo Mineiro e Alto Paranaíba, incluindo Uberaba, Araguari, Patos de Minas, Ituiutaba e cidades vizinhas.",
      },
    },
    {
      "@type": "Question",
      "name": "Como solicitar orçamento na AcrilUdi?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Você pode solicitar orçamento pelo WhatsApp (34) 99765-0505, pelo e-mail acriludi@acriludi.com.br ou visitando nossa loja na Av. Dom Pedro II, 705.",
      },
    },
  ],
};

const services = [
  { label: "Placas e Sinalização", href: "/servicos/placas-sinalizacao" },
  { label: "Impressão Digital", href: "/servicos/impressao-digital" },
  { label: "Letras Caixas e Fachadas", href: "/servicos/letras-caixas-fachadas" },
  { label: "Acrílicos e Troféus", href: "/servicos/acrilicos-trofeus" },
  { label: "Adesivos e Banners", href: "/servicos/adesivos-banners" },
  { label: "Sinalização de Trânsito", href: "/servicos/sinalizacao-transito" },
];

const cities = [
  "Uberlândia", "Uberaba", "Araguari", "Patos de Minas",
  "Ituiutaba", "Monte Alegre de Minas", "Tupaciguara", "Centralina",
];

const faqs = [
  {
    q: "Onde fica a AcrilUdi em Uberlândia?",
    a: "Estamos na Av. Dom Pedro II, 705 – Bairro Alto Umuarama, Uberlândia-MG, CEP 38405-280.",
  },
  {
    q: "Qual o horário de funcionamento?",
    a: "De segunda a sexta das 08h às 18h e aos sábados das 08h às 12h.",
  },
  {
    q: "Vocês atendem outras cidades além de Uberlândia?",
    a: "Sim! Atendemos toda a região do Triângulo Mineiro e Alto Paranaíba: Uberaba, Araguari, Patos de Minas, Ituiutaba e cidades vizinhas.",
  },
  {
    q: "Como solicitar um orçamento?",
    a: "Pelo WhatsApp (34) 99765-0505, pelo e-mail acriludi@acriludi.com.br ou visitando nossa loja presencialmente.",
  },
];

export default function LocalizacaoPage() {
  return (
    <PageLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="py-16 border-b" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "rgba(255,215,0,0.1)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs mb-8" style={{ color: "var(--text-muted)" }}>
            <Link href="/" className="hover:text-yellow-400 transition-colors">Início</Link>
            <span>/</span>
            <span style={{ color: "var(--yellow)" }}>Localização</span>
          </nav>

          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--yellow)" }}>
              Onde estamos
            </span>
            <h1 className="text-4xl md:text-5xl font-black mt-3 mb-5 leading-tight">
              AcrilUdi em<br />
              <span style={{ color: "var(--yellow)" }}>Uberlândia-MG</span>
            </h1>
            <p className="text-lg leading-relaxed mb-8" style={{ color: "var(--text-muted)" }}>
              Referência em <strong className="text-white">comunicação visual em Uberlândia</strong> há mais de 17 anos.
              Placas, fachadas, adesivos, impressão digital e acrílicos com qualidade e entrega ágil.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/5534997650505?text=Olá! Gostaria de um orçamento."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all hover:brightness-110"
                style={{ backgroundColor: "var(--yellow)", color: "#000" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Pedir Orçamento
              </a>
              <a
                href="https://maps.google.com/?q=Av.+Dom+Pedro+II,+705+Alto+Umuarama+Uberlândia+MG"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm border transition-all hover:border-yellow-400"
                style={{ borderColor: "rgba(255,215,0,0.3)", color: "var(--text-muted)" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Ver no Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Mapa + Info */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

            {/* Mapa */}
            <div className="lg:col-span-3 rounded-2xl overflow-hidden" style={{ minHeight: "450px", border: "1px solid rgba(255,215,0,0.12)" }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4477.8713315131145!2d-48.24504962404098!3d-18.888046206711845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94a445501decbb37%3A0xdc067920b27447fc!2sAcril%20Udi%20Servi%C3%A7os%2C%20Placas%2C%20Adesivos%2C%20Acrilicos%2C%20banner%20e%20outros!5e1!3m2!1spt-BR!2sbr!4v1784806052338!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "450px", filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Localização AcrilUdi – Av. Dom Pedro II, 705 – Alto Umuarama – Uberlândia-MG"
              />
            </div>

            {/* Cards de informação */}
            <div className="lg:col-span-2 flex flex-col gap-4">

              {/* Endereço */}
              <div className="p-5 rounded-2xl" style={{ backgroundColor: "var(--bg-card)", border: "1px solid rgba(255,215,0,0.12)" }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(255,215,0,0.12)", color: "var(--yellow)" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--yellow)" }}>Endereço</span>
                </div>
                <address className="not-italic text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  <strong className="text-white block text-base mb-1">Av. Dom Pedro II, 705</strong>
                  Alto Umuarama – Uberlândia – MG<br />
                  CEP: 38405-280
                </address>
                <a
                  href="https://maps.google.com/?q=Av.+Dom+Pedro+II,+705+Alto+Umuarama+Uberlândia+MG"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold transition-colors hover:text-yellow-400"
                  style={{ color: "var(--yellow)" }}
                >
                  Abrir no Google Maps
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                  </svg>
                </a>
              </div>

              {/* Horário */}
              <div className="p-5 rounded-2xl" style={{ backgroundColor: "var(--bg-card)", border: "1px solid rgba(255,215,0,0.12)" }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(255,215,0,0.12)", color: "var(--yellow)" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <circle cx="12" cy="12" r="10" /><polyline points="12,6 12,12 16,14" />
                    </svg>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--yellow)" }}>Horário de Funcionamento</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span style={{ color: "var(--text-muted)" }}>Segunda a Sexta</span>
                    <span className="font-semibold">08h – 18h</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: "var(--text-muted)" }}>Sábado</span>
                    <span className="font-semibold">08h – 12h</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: "var(--text-muted)" }}>Domingo</span>
                    <span className="font-semibold" style={{ color: "var(--text-muted)" }}>Fechado</span>
                  </div>
                </div>
              </div>

              {/* Contato */}
              <div className="p-5 rounded-2xl" style={{ backgroundColor: "rgba(255,215,0,0.06)", border: "1px solid rgba(255,215,0,0.25)" }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "var(--yellow)", color: "#000" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--yellow)" }}>WhatsApp</span>
                </div>
                <a
                  href="https://wa.me/5534997650505?text=Olá! Gostaria de um orçamento."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-lg transition-colors hover:text-yellow-300"
                  style={{ color: "var(--yellow)" }}
                >
                  (34) 99765-0505
                </a>
                <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>Resposta rápida • Orçamento sem compromisso</p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section className="py-16 border-t" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "rgba(255,215,0,0.07)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

            <div>
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--yellow)" }}>
                O que fazemos
              </span>
              <h2 className="text-2xl md:text-3xl font-black mt-3 mb-4">
                Serviços de comunicação visual<br />
                <span style={{ color: "var(--yellow)" }}>em Uberlândia</span>
              </h2>
              <p className="text-sm leading-relaxed mb-8" style={{ color: "var(--text-muted)" }}>
                Há mais de 17 anos a AcrilUdi entrega soluções completas em comunicação visual para
                empresas, comércios e indústrias de Uberlândia e região. Do projeto à instalação,
                com qualidade e agilidade.
              </p>
              <ul className="flex flex-col gap-3">
                {services.map((s) => (
                  <li key={s.label}>
                    <Link
                      href={s.href}
                      className="flex items-center gap-3 text-sm transition-colors hover:text-yellow-400 group"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <span className="w-2 h-2 rounded-full flex-shrink-0 transition-transform group-hover:scale-125" style={{ backgroundColor: "var(--yellow)" }} />
                      {s.label}
                      <svg className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--yellow)" }}>
                Área de atuação
              </span>
              <h2 className="text-2xl md:text-3xl font-black mt-3 mb-4">
                Atendemos toda a região do<br />
                <span style={{ color: "var(--yellow)" }}>Triângulo Mineiro</span>
              </h2>
              <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-muted)" }}>
                Além de Uberlândia, realizamos produção e instalação em diversas cidades da região.
                Entre em contato para verificar o atendimento na sua cidade.
              </p>
              <ul className="grid grid-cols-2 gap-2">
                {cities.map((c) => (
                  <li key={c} className="flex items-center gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--yellow)" strokeWidth="2.5">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
                    </svg>
                    {c}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 border-t" style={{ borderColor: "rgba(255,215,0,0.07)" }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--yellow)" }}>
              Dúvidas frequentes
            </span>
            <h2 className="text-2xl md:text-3xl font-black mt-3">
              Perguntas sobre nossa localização
            </h2>
          </div>
          <div className="flex flex-col gap-4">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="p-6 rounded-2xl"
                style={{ backgroundColor: "var(--bg-card)", border: "1px solid rgba(255,215,0,0.08)" }}
              >
                <h3 className="font-bold text-base mb-2">{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 border-t" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "rgba(255,215,0,0.07)" }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black mb-4">
            Pronto para transformar sua<br />
            <span style={{ color: "var(--yellow)" }}>comunicação visual?</span>
          </h2>
          <p className="text-sm mb-8" style={{ color: "var(--text-muted)" }}>
            Visite-nos na Av. Dom Pedro II, 705 ou solicite seu orçamento agora pelo WhatsApp.
            Resposta rápida e sem compromisso.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/5534997650505?text=Olá! Gostaria de um orçamento."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold transition-all hover:brightness-110"
              style={{ backgroundColor: "var(--yellow)", color: "#000" }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Solicitar Orçamento
            </a>
            <Link
              href="/orcamento"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold border transition-all hover:border-yellow-400 hover:text-white"
              style={{ borderColor: "rgba(255,215,0,0.3)", color: "var(--text-muted)" }}
            >
              Formulário de Orçamento
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
