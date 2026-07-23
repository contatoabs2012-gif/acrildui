import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";

export default function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="pt-20 min-h-screen" style={{ backgroundColor: "var(--bg-primary)" }}>
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
