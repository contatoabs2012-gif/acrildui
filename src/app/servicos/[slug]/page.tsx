import { Metadata } from "next";
import { services } from "./serviceData";
import ServicePageClient from "./ServicePageClient";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [
    { slug: "fachadas" },
    { slug: "placas-sinalizacao" },
    { slug: "impressao-digital" },
    { slug: "acrilicos" },
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services[slug];
  if (!service) return {};
  return {
    title: `${service.title} em Uberlândia | AcrilUdi`,
    description: service.description,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  return <ServicePageClient slug={slug} />;
}
