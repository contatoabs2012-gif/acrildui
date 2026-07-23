"use client";

// To activate the Instagram feed:
// 1. Go to behold.so and create a free account
// 2. Connect the @acriludi Instagram account
// 3. Copy your Feed ID (looks like: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx)
// 4. Replace BEHOLD_FEED_ID below with the actual ID
const BEHOLD_FEED_ID = ""; // <- paste your Behold feed ID here

export default function InstagramFeed() {
  return (
    <section
      className="py-24"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span
            className="text-sm font-bold uppercase tracking-widest"
            style={{ color: "var(--yellow)" }}
          >
            Redes Sociais
          </span>
          <h2 className="text-3xl md:text-4xl font-black mt-3 mb-4">
            No Instagram
          </h2>
          <p style={{ color: "var(--text-muted)" }}>
            Acompanhe os nossos trabalhos e novidades no{" "}
            <a
              href="https://www.instagram.com/acriludi/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold"
              style={{ color: "var(--yellow)" }}
            >
              @acriludi
            </a>
          </p>
        </div>

        {/* Behold Feed or placeholder */}
        {BEHOLD_FEED_ID ? (
          <div
            className="rounded-2xl overflow-hidden"
            dangerouslySetInnerHTML={{
              __html: `<behold-widget feed-id="${BEHOLD_FEED_ID}"></behold-widget>`,
            }}
          />
        ) : (
          /* Placeholder grid until Behold is configured */
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <a
                key={i}
                href="https://www.instagram.com/acriludi/"
                target="_blank"
                rel="noopener noreferrer"
                className="relative rounded-xl overflow-hidden group"
                style={{ aspectRatio: "1", backgroundColor: "var(--bg-card)" }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="rgba(255,215,0,0.3)"
                    strokeWidth="1.5"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="M21 15l-5-5L5 21" />
                  </svg>
                </div>
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{ backgroundColor: "rgba(255,215,0,0.15)" }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--yellow)">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-10">
          <a
            href="https://www.instagram.com/acriludi/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold border transition-all duration-200 hover:scale-105"
            style={{ borderColor: "rgba(255,215,0,0.4)", color: "var(--yellow)" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            Seguir no Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
