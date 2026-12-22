import { Metadata } from "next";
import PageLayout from "@/components/PageLayout";

export const metadata: Metadata = {
  title: "Política de Privacidade | AcrilUdi",
  description:
    "Saiba como a AcrilUdi coleta, usa e protege seus dados pessoais. Transparência e segurança no tratamento de informações.",
};

const sections = [
  {
    title: "Quem somos",
    content: (
      <p>
        A <strong style={{ color: "#fff" }}>AcrilUdi</strong> é uma empresa especializada em comunicação visual,
        localizada na Av. Dom Pedro II, 705 – Alto Umuarama – Uberlândia-MG. Para dúvidas sobre privacidade, entre em contato pelo
        e-mail{" "}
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
  {
    title: "Dados coletados",
    content: (
      <ul className="flex flex-col gap-2 list-disc list-inside">
        <li>Nome, telefone e e-mail fornecidos via formulários de contato e orçamento.</li>
        <li>Dados de navegação (páginas visitadas, tempo de sessão) via cookies analíticos, se aceitos.</li>
        <li>Mensagens enviadas via WhatsApp para fins de atendimento.</li>
      </ul>
    ),
  },
  {
    title: "Como usamos os dados",
    content: (
      <ul className="flex flex-col gap-2 list-disc list-inside">
        <li>Responder solicitações de orçamento e contato.</li>
        <li>Melhorar a experiência do site com base em dados de navegação (apenas se aceito).</li>
        <li>Não utilizamos seus dados para envio de spam ou comunicações não solicitadas.</li>
      </ul>
    ),
  },
  {
    title: "Cookies",
    content: (
      <>
        <p className="mb-3">Utilizamos três tipos de cookies:</p>
        <ul className="flex flex-col gap-2 list-disc list-inside">
          <li>
            <strong style={{ color: "#fff" }}>Funcionais:</strong> necessários para o funcionamento básico do site.
            Não podem ser recusados.
          </li>
          <li>
            <strong style={{ color: "#fff" }}>Analíticos:</strong> Google Analytics para entender como os visitantes
            usam o site. Você pode recusar esses cookies na barra de consentimento.
          </li>
          <li>
            <strong style={{ color: "#fff" }}>Publicidade:</strong> Google Ads para medir o resultado dos nossos
            anúncios, como cliques no botão de WhatsApp. Ao escolher &quot;Essenciais&quot;, esses cookies são recusados.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "Compartilhamento de dados",
    content: (
      <ul className="flex flex-col gap-2 list-disc list-inside">
        <li>Não vendemos nem alugamos seus dados pessoais a terceiros.</li>
        <li>
          Caso aceite cookies analíticos, dados de navegação anônimos são compartilhados com o Google Analytics.
        </li>
      </ul>
    ),
  },
  {
    title: "Seus direitos",
    content: (
      <>
        <p className="mb-3">
          Conforme a Lei Geral de Proteção de Dados (LGPD – Lei nº 13.709/2018), você tem direito a:
        </p>
        <ul className="flex flex-col gap-2 list-disc list-inside">
          <li>Acessar os dados que temos sobre você.</li>
          <li>Solicitar correção de dados incorretos.</li>
          <li>Solicitar a exclusão dos seus dados.</li>
        </ul>
        <p className="mt-3">
          Para exercer esses direitos, entre em contato pelo e-mail{" "}
          <a
            href="mailto:acriludi@acriludi.com.br"
            style={{ color: "var(--yellow)", textDecoration: "underline" }}
          >
            acriludi@acriludi.com.br
          </a>
          .
        </p>
      </>
    ),
  },
  {
    title: "Encarregado de Dados (DPO)",
    content: (
      <p>
        Nosso encarregado pelo tratamento de dados pessoais pode ser contatado pelo e-mail{" "}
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

export default function PrivacyPage() {
  return (
    <PageLayout>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <h1
          className="text-3xl md:text-4xl font-black mb-3"
          style={{ color: "#fff" }}
        >
          Política de Privacidade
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
