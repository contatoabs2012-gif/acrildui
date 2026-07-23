import { Metadata } from "next";
import PageLayout from "@/components/PageLayout";

export const metadata: Metadata = {
  title: "Termos de Uso | AcrilUdi",
  description:
    "Leia os Termos de Uso do site da AcrilUdi. Condições de acesso e utilização do site de comunicação visual em Uberlândia-MG.",
};

const sections = [
  {
    title: "Aceitação dos termos",
    content: (
      <p>
        Ao acessar e utilizar o site da AcrilUdi, você concorda com os presentes Termos de Uso. Se não concordar
        com alguma condição, recomendamos que não utilize o site. A AcrilUdi reserva-se o direito de alterar estes
        termos a qualquer momento, sendo as alterações vigentes a partir de sua publicação.
      </p>
    ),
  },
  {
    title: "Uso do site",
    content: (
      <ul className="flex flex-col gap-2 list-disc list-inside">
        <li>O site tem caráter informativo e destina-se à apresentação de serviços e produtos da AcrilUdi.</li>
        <li>
          Não garantimos disponibilidade ininterrupta do site. Podemos realizar manutenções ou atualizações sem
          aviso prévio.
        </li>
        <li>É proibido utilizar o site para fins ilícitos ou contrários à legislação brasileira.</li>
      </ul>
    ),
  },
  {
    title: "Propriedade intelectual",
    content: (
      <p>
        Todo o conteúdo do site – incluindo textos, imagens, logotipos, layout e código – pertence à{" "}
        <strong style={{ color: "#fff" }}>AcrilUdi</strong> ou a seus fornecedores e é protegido por leis de
        propriedade intelectual. É vedada a reprodução, distribuição ou uso comercial sem autorização prévia e por
        escrito da AcrilUdi.
      </p>
    ),
  },
  {
    title: "Orçamentos e preços",
    content: (
      <ul className="flex flex-col gap-2 list-disc list-inside">
        <li>
          Os valores mencionados em orçamentos enviados via WhatsApp ou formulários são estimativas sujeitas à
          confirmação após análise detalhada do projeto.
        </li>
        <li>Orçamentos têm validade de 5 dias úteis, salvo indicação contrária.</li>
        <li>
          A AcrilUdi não se responsabiliza por erros tipográficos em informações de preço publicadas no site.
        </li>
      </ul>
    ),
  },
  {
    title: "Responsabilidades",
    content: (
      <ul className="flex flex-col gap-2 list-disc list-inside">
        <li>
          A AcrilUdi não se responsabiliza por danos decorrentes do uso ou impossibilidade de uso do site.
        </li>
        <li>
          Links para sites de terceiros (como WhatsApp e Instagram) são fornecidos por conveniência e não implicam
          responsabilidade pelo conteúdo desses sites.
        </li>
      </ul>
    ),
  },
  {
    title: "Legislação aplicável",
    content: (
      <p>
        Estes Termos de Uso são regidos pela legislação brasileira. Fica eleito o foro da comarca de{" "}
        <strong style={{ color: "#fff" }}>Uberlândia-MG</strong> para dirimir quaisquer controvérsias decorrentes
        deste instrumento.
      </p>
    ),
  },
  {
    title: "Contato",
    content: (
      <p>
        Para dúvidas sobre estes Termos de Uso, entre em contato pelo e-mail{" "}
        <a
          href="mailto:acriludi@acriludi.com.br"
          style={{ color: "var(--yellow)", textDecoration: "underline" }}
        >
          acriludi@acriludi.com.br
        </a>
        .
      </p>
    ),
  },
];

export default function TermosPage() {
  return (
    <PageLayout>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <h1
          className="text-3xl md:text-4xl font-black mb-3"
          style={{ color: "#fff" }}
        >
          Termos de Uso
        </h1>
        <p className="text-sm mb-12" style={{ color: "var(--text-muted)" }}>
          Uberlândia, Janeiro de 2025
        </p>

        <div className="flex flex-col gap-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2
                className="text-xl font-bold mb-4 pl-4"
                style={{
                  color: "var(--yellow)",
                  borderLeft: "3px solid var(--yellow)",
                }}
              >
                {section.title}
              </h2>
              <div
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                {section.content}
              </div>
            </section>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
