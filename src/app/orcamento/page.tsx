import { Metadata } from "next";
import OrcamentoClient from "./OrcamentoClient";

export const metadata: Metadata = {
  title: "Solicitar Orçamento | AcrilUdi",
  description:
    "Solicite um orçamento gratuito para comunicação visual em Uberlândia. Fachadas, placas, impressão digital e acrílicos personalizados. Resposta em até 2h.",
};

export default function OrcamentoPage() {
  return <OrcamentoClient />;
}
