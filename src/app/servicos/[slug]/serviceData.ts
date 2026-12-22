export type ServiceData = {
  title: string;
  subtitle: string;
  description: string;
  items: string[];
  faqs: { q: string; a: string }[];
  image: string;
  whatsapp: string;
};

export const services: Record<string, ServiceData> = {
  fachadas: {
    title: "Fachadas e Letras Caixas",
    subtitle: "Presença marcante na entrada do seu negócio",
    description:
      "Letras caixas iluminadas e simples, fachadas comerciais e revestimentos com qualidade e durabilidade para destacar sua empresa em Uberlândia.",
    items: [
      "Letras caixas iluminadas (LED)",
      "Letras caixas simples",
      "Fachadas comerciais completas",
      "Revestimentos em ACM",
      "Projetos personalizados",
    ],
    faqs: [
      {
        q: "Qual o prazo para produção de letras caixas?",
        a: "Em média 7 a 15 dias úteis dependendo do tamanho e complexidade.",
      },
      {
        q: "As letras caixas incluem instalação?",
        a: "Sim, realizamos produção e instalação em Uberlândia e região.",
      },
      {
        q: "Quais materiais são usados?",
        a: "Trabalhamos com acrílico, PVC expandido, aço inox, alumínio e ACM com iluminação LED interna.",
      },
    ],
    image: "/servicos/fachadas.webp",
    whatsapp:
      "https://wa.me/5534997650505?text=Olá! Gostaria de um orçamento para fachada ou letras caixas.",
  },
  "placas-sinalizacao": {
    title: "Placas e Sinalização",
    subtitle: "Comunicação visual clara e profissional para sua empresa",
    description:
      "Placas indicativas, de segurança do trabalho, sinalização de trânsito e ambiental para empresas, indústrias e comércio em Uberlândia-MG.",
    items: [
      "Placas indicativas",
      "Sinalização de segurança (NR)",
      "Sinalização de trânsito",
      "Placas de identificação de ambientes",
      "Totens e painéis",
    ],
    faqs: [
      {
        q: "As placas seguem normas da ABNT?",
        a: "Sim, produzimos conforme ABNT NBR 7195 e NR-26 para sinalização de segurança do trabalho.",
      },
      {
        q: "Quais materiais para as placas?",
        a: "PVC, acrílico, alumínio e aço inox, com impressão digital de alta resolução.",
      },
      {
        q: "Fazem sinalização para condomínios?",
        a: "Sim, atendemos condomínios, empresas, indústrias, clínicas e estabelecimentos comerciais.",
      },
    ],
    image: "/servicos/placas-sinalizacao.webp",
    whatsapp:
      "https://wa.me/5534997650505?text=Olá! Gostaria de um orçamento para placas e sinalização.",
  },
  "impressao-digital": {
    title: "Adesivos e Impressão Digital",
    subtitle: "Adesivo personalizado em vinil, com entrega e aplicação",
    description:
      "Adesivos personalizados para carro, parede, vitrine e porta de vidro, além de banners, faixas e lonas. Impressão digital em Uberlândia, com entrega e aplicação.",
    items: [
      "Adesivos personalizados em vinil",
      "Adesivos para carro e frota",
      "Adesivos de parede",
      "Adesivos para vitrine e porta de vidro",
      "Adesivo jateado",
      "Adesivo recortado",
      "Banners e faixas",
      "Lonas impressas",
      "Materiais para PDV",
      "Impressão para gráficas e revendas",
    ],
    faqs: [
      {
        q: "Vocês entregam e aplicam os adesivos?",
        a: "Sim, fazemos a entrega e também a aplicação dos adesivos.",
      },
      {
        q: "Fazem impressão para gráficas e revendas?",
        a: "Sim, atendemos gráficas e revendas com preço por metro. Fale com a gente pelo WhatsApp para um orçamento.",
      },
      {
        q: "Qual resolução de impressão?",
        a: "Trabalhamos com impressão de até 1440 dpi para garantir qualidade em qualquer tamanho.",
      },
      {
        q: "Os materiais são resistentes ao sol?",
        a: "Sim, usamos tintas UV e laminação que protegem contra sol, chuva e abrasão.",
      },
      {
        q: "Fazem adesivos para carros?",
        a: "Sim, trabalhamos com adesivos e envelopamentos parciais para veículos.",
      },
    ],
    image: "/servicos/impressao-digital.webp",
    whatsapp:
      "https://wa.me/5534997650505?text=Olá! Gostaria de um orçamento para adesivos ou impressão digital.",
  },
  acrilicos: {
    title: "Acrílicos Personalizados",
    subtitle: "Sofisticação e qualidade em cada peça",
    description:
      "Troféus, displays, urnas e peças sob medida em acrílico de alta qualidade. Acabamento impecável para presentear, expor ou promover sua marca.",
    items: [
      "Troféus personalizados",
      "Displays e expositores",
      "Urnas e caixas acrílicas",
      "Porta-retratos e porta-folhetos",
      "Peças em PVC expandido",
      "Peças sob medida",
    ],
    faqs: [
      {
        q: "Fazem troféus com logotipo?",
        a: "Sim, personalizamos com gravação a laser, impressão UV ou recorte CNC com o logotipo do cliente.",
      },
      {
        q: "Qual espessura do acrílico?",
        a: "Trabalhamos com diversas espessuras de 2mm a 20mm dependendo da aplicação.",
      },
      {
        q: "Atendem pedidos em quantidade?",
        a: "Sim, atendemos pedidos de peças únicas ou lotes maiores com desconto por quantidade.",
      },
    ],
    image: "/servicos/acrilicos.webp",
    whatsapp:
      "https://wa.me/5534997650505?text=Olá! Gostaria de um orçamento para peças em acrílico.",
  },
};
