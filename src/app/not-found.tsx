import Link from "next/link";
import PageLayout from "@/components/PageLayout";

export default function NotFound() {
  return (
    <PageLayout>
      <section
        className="relative flex flex-col items-center justify-center min-h-[80vh] px-4 text-center overflow-hidden"
      >
        {/* Yellow glow background */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,215,0,0.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* 404 */}
        <h1
          className="font-black leading-none mb-4"
          style={{ fontSize: "clamp(100px, 20vw, 180px)", color: "var(--yellow)", lineHeight: 1 }}
        >
          404
        </h1>

        <h2
          className="text-2xl md:text-3xl font-bold mb-4"
          style={{ color: "#fff" }}
        >
          Página não encontrada
        </h2>

        <p
          className="text-base md:text-lg mb-10 max-w-md"
          style={{ color: "var(--text-muted)" }}
        >
          A página que você está procurando não existe ou foi movida.
          Que tal voltar ao início ou solicitar um orçamento?
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-8 py-3 rounded-full font-bold text-base transition-all duration-200"
            style={{ backgroundColor: "var(--yellow)", color: "#000" }}
          >
            Voltar ao início
          </Link>
          <a
            href="https://wa.me/5534997650505?text=Olá!"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa px-8 py-3 rounded-full font-bold text-base transition-all duration-200"
            style={{
              border: "1px solid rgba(255,215,0,0.5)",
              color: "var(--yellow)",
              backgroundColor: "transparent",
            }}
          >
            Solicitar Orçamento
          </a>
        </div>
      </section>
    </PageLayout>
  );
}
