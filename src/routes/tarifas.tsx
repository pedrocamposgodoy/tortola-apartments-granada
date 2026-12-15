import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";
import { EMPRESA } from "@/lib/empresa";
import { PDF_TARIFAS, REGLAS_TARIFAS, TRAMOS } from "@/lib/tarifas";
import { LanguageSelector } from "@/components/LanguageSelector";
import { LegalLinks } from "@/components/LegalLinks";

const URL_PAGINA = "https://www.apartamentostortola.com/tarifas";
const TITULO = "Tarifas | Apartamentos Tórtola 10 · Granada";
const DESCRIPCION =
  "Tarifas de los apartamentos Tórtola 10 en Granada: 85 € por noche entre semana y 120 € en fin de semana, hasta 4 personas, limpieza e IVA incluidos. Reserva directa.";

export const Route = createFileRoute("/tarifas")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESCRIPCION },
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESCRIPCION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL_PAGINA },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL_PAGINA }],
  }),
  component: Tarifas,
});

function Tarifas() {
  const asunto = encodeURIComponent("Consulta: tarifas");
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="absolute inset-x-0 top-0 z-20 border-b border-border bg-background/90 shadow-sm backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
          <Link to="/" translate="no" className="notranslate inline-flex items-center">
            <img
              src="/images/logo-tortola.png"
              alt="Apartamentos Tórtola 10 · Granada"
              width={640}
              height={640}
              className="h-20 w-auto rounded-full bg-background/90 shadow-sm sm:h-24"
            />
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/"
              className="hidden rounded-full border border-border px-5 py-2 text-sm text-foreground transition-colors hover:bg-muted sm:inline-block"
            >
              Inicio
            </Link>
            <Link
              to="/"
              hash="contacto"
              className="rounded-full border border-border px-3 py-2 text-xs text-foreground transition-colors hover:bg-muted sm:px-5 sm:text-sm"
            >
              Reservar
            </Link>
            <LanguageSelector />
          </div>
        </nav>
      </header>

      <section className="relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div aria-hidden="true" className="absolute inset-0 bg-lattice opacity-70" />
        <div className="relative mx-auto max-w-3xl px-6 pb-10 pt-36 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">
            Calle Tórtola 10 · Granada
          </p>
          <h1 className="mt-4 font-display text-4xl leading-tight text-foreground sm:text-5xl">
            Tarifas
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base font-medium text-foreground/80">
            Misma tarifa en los tres apartamentos. Por noche, hasta 4 personas, con limpieza final
            e IVA incluidos. Reserva directa, sin comisiones.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-10">
        <div className="grid gap-5 sm:grid-cols-2">
          {TRAMOS.map((t) => (
            <article
              key={t.clave}
              className={
                t.destacado
                  ? "rounded-3xl bg-primary px-6 py-9 text-center text-primary-foreground"
                  : "rounded-3xl border border-border bg-white px-6 py-9 text-center text-foreground"
              }
              style={{ boxShadow: "var(--shadow-soft)" }}
            >
              <h2 className="text-xs font-semibold uppercase tracking-[0.25em] opacity-80">
                {t.titulo}
              </h2>
              <div className="mt-4 font-display text-6xl font-bold leading-none">
                {t.precio} <span className="text-3xl font-medium">€</span>
              </div>
              <div className="mt-2 text-sm opacity-80">por noche</div>
              <div className="mx-auto my-4 h-px w-12 bg-current opacity-30" />
              <div className="text-sm font-medium">{t.detalle}</div>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-3xl border border-border bg-card p-6">
          <h2 className="font-display text-2xl">Cómo se aplican los precios</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
            {REGLAS_TARIFAS.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>

        <div className="mt-8 text-center">
          <a
            href={PDF_TARIFAS}
            download
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <Download className="h-4 w-4" />
            Descargar las tarifas en PDF
          </a>
          <br />
          <a
            href={`mailto:${EMPRESA.email}?subject=${asunto}`}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105"
          >
            Consultar disponibilidad
            <ArrowRight className="h-4 w-4" />
          </a>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
            El calendario de reservas está desactivado: los apartamentos están todavía en fase de
            apertura. Para consultar disponibilidad, es mejor que nos escribas por correo.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Escríbenos a{" "}
            <a href={`mailto:${EMPRESA.email}`} className="font-medium text-primary hover:underline">
              {EMPRESA.email}
            </a>
          </p>
        </div>
      </section>

      <footer className="border-t border-border py-10 text-center text-xs text-muted-foreground">
        <img
          src="/images/logo-tortola.png"
          alt="Apartamentos Tórtola 10 · Granada"
          width={640}
          height={640}
          className="mx-auto mb-4 h-44 w-auto sm:h-52"
        />
        <div className="mb-3 flex flex-wrap justify-center gap-4">
          <Link to="/" className="hover:text-primary">
            Inicio
          </Link>
          <Link to="/tarifas" className="hover:text-primary">
            Tarifas
          </Link>
          <Link to="/experiencias" className="hover:text-primary">
            Experiencias
          </Link>
          <Link to="/estancias-medias" className="hover:text-primary">
            Estancias de varias semanas o meses
          </Link>
          <Link to="/guia" className="hover:text-primary">
            Guía del viajero
          </Link>
          <Link to="/" hash="contacto" className="hover:text-primary">
            Reservar
          </Link>
        </div>
        <p className="mb-2 text-sm text-foreground">
          <a href={`tel:${EMPRESA.telefonoLink}`} className="hover:text-primary">
            {EMPRESA.telefono}
          </a>
          {" · "}
          <a href={`mailto:${EMPRESA.email}`} className="hover:text-primary">
            {EMPRESA.email}
          </a>
        </p>
        <LegalLinks />
        © {new Date().getFullYear()}{" "}
        <span translate="no" className="notranslate">
          MAFERASUR, S.L.
        </span>{" "}
        · <span translate="no" className="notranslate">Apartamentos Tórtola 10</span> · Granada
      </footer>
    </div>
  );
}
