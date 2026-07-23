const contactItems = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
    label: "WhatsApp",
    value: "(34) 99765-0505",
    href: "https://wa.me/5534997650505?text=Olá! Gostaria de um orçamento.",
    highlight: true,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.37 9.8a19.79 19.79 0 01-3.07-8.63A2 2 0 012.27 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006 6l1.27-.63a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0121 15.84v1.08z" />
      </svg>
    ),
    label: "Telefone",
    value: "(34) 99765-0505",
    href: "tel:+5534997650505",
    highlight: false,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    label: "E-mail",
    value: "acriludi@acriludi.com.br",
    href: "mailto:acriludi@acriludi.com.br",
    highlight: false,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: "Endereço",
    value: "Av. Dom Pedro II, 705 – Alto Umuarama – Uberlândia-MG",
    href: "https://maps.google.com/?q=Av.+Dom+Pedro+II,+705+Alto+Umuarama+Uberlândia+MG",
    highlight: false,
  },
];

export default function Contact() {
  return (
    <section
      id="contato"
      className="py-24"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="text-sm font-bold uppercase tracking-widest"
            style={{ color: "var(--yellow)" }}
          >
            Entre em contato
          </span>
          <h2 className="text-3xl md:text-4xl font-black mt-3 mb-4">
            Fale com a AcrilUdi
          </h2>
          <p style={{ color: "var(--text-muted)" }}>
            Solicite um orçamento ou tire suas dúvidas. Respondemos rapidamente!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Contact cards */}
          <div className="flex flex-col gap-4">
            {contactItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center gap-4 p-5 rounded-2xl transition-all duration-200 hover:-translate-y-0.5 group"
                style={{
                  backgroundColor: item.highlight ? "rgba(255,215,0,0.1)" : "var(--bg-card)",
                  border: item.highlight
                    ? "1px solid rgba(255,215,0,0.35)"
                    : "1px solid rgba(255,215,0,0.08)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: item.highlight ? "var(--yellow)" : "rgba(255,215,0,0.12)",
                    color: item.highlight ? "#000" : "var(--yellow)",
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: "var(--text-muted)" }}>
                    {item.label}
                  </div>
                  <div className="font-bold text-sm">{item.value}</div>
                </div>
                <svg
                  className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                  width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" style={{ color: "var(--yellow)" }}
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            ))}

            {/* Hours */}
            <div
              className="p-5 rounded-2xl"
              style={{ backgroundColor: "var(--bg-card)", border: "1px solid rgba(255,215,0,0.08)" }}
            >
              <div className="flex items-center gap-3 mb-3">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--yellow)" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12,6 12,12 16,14" />
                </svg>
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                  Horário de Atendimento
                </span>
              </div>
              <div className="text-sm space-y-1">
                <div className="flex justify-between">
                  <span style={{ color: "var(--text-muted)" }}>Segunda a Sexta</span>
                  <span className="font-semibold">08h – 18h</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: "var(--text-muted)" }}>Sábado</span>
                  <span className="font-semibold">08h – 12h</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Map */}
          <div className="rounded-2xl overflow-hidden" style={{ minHeight: "400px", border: "1px solid rgba(255,215,0,0.1)" }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4477.8713315131145!2d-48.24504962404098!3d-18.888046206711845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94a445501decbb37%3A0xdc067920b27447fc!2sAcril%20Udi%20Servi%C3%A7os%2C%20Placas%2C%20Adesivos%2C%20Acrilicos%2C%20banner%20e%20outros!5e1!3m2!1spt-BR!2sbr!4v1784806052338!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px", filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização AcrilUdi"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
