import { useState, type CSSProperties } from "react";
import { Accessibility, Mail, PawPrint } from "lucide-react";

export type Foto = { src: string; alt: string };
export type Apto = {
  id: string;
  nombre: string;
  colorFondo: string;
  borde: string;
  accesible: boolean;
  mascotas?: boolean;
  desc: string;
  detalles: string[];
  fotos: Foto[];
};
type Props = {
  apartamentos: Apto[];
  abrir: (a: Apto, index: number) => void;
};

// Cada apartamento conserva su identidad sin alterar la paleta general de Tórtola.
const temas: Record<string, { fondo: string; acento: string; suave: string; borde: string }> = {
  perla: { fondo: "oklch(0.975 0.008 80)", acento: "oklch(0.42 0.025 70)", suave: "oklch(0.935 0.018 75)", borde: "oklch(0.80 0.022 75)" },
  jade: { fondo: "oklch(0.965 0.018 155)", acento: "oklch(0.40 0.065 158)", suave: "oklch(0.91 0.035 155)", borde: "oklch(0.72 0.07 153)" },
  coral: { fondo: "oklch(0.97 0.018 35)", acento: "oklch(0.43 0.10 35)", suave: "oklch(0.925 0.035 35)", borde: "oklch(0.75 0.10 35)" },
};
const temaPorDefecto = temas.perla;

const mailto = (nombre: string) =>
  `mailto:reservas@apartamentostortola.com?subject=${encodeURIComponent("Consulta " + nombre)}`;

function Cuerpo({ a, className = "" }: { a: Apto; className?: string }) {
  return (
    <div className={`flex flex-1 flex-col px-6 pb-6 pt-5 ${className}`}>
      <h3 translate="no" className="notranslate font-display text-3xl font-semibold leading-tight text-[var(--apto-acento)]">{a.nombre}</h3>
      <p className="mt-3 text-sm leading-relaxed text-foreground/85">{a.desc}</p>
      <ul className="mb-6 mt-5 flex flex-wrap gap-2">
        {a.detalles.map((d) => (
          <li key={d} className="rounded-full bg-[var(--apto-suave)] px-3 py-1.5 text-xs font-semibold text-[var(--apto-acento)]">{d}</li>
        ))}
      </ul>
      <a
        href={mailto(a.nombre)}
        className="mt-auto flex w-full items-center justify-center gap-2 rounded-full bg-[var(--apto-acento)] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--apto-acento)]"
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
        Consultar este apartamento
      </a>
    </div>
  );
}

function Etiquetas({ a }: { a: Apto }) {
  return (
    <>
      {(a.accesible || a.mascotas) && (
        <div className="pointer-events-none absolute left-3 top-3 z-10 flex flex-col items-start gap-1.5">
          {a.accesible && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-foreground">
              <Accessibility className="h-3.5 w-3.5" />
              Adaptado para personas con movilidad reducida
            </span>
          )}
          {a.mascotas && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-foreground">
              <PawPrint className="h-3.5 w-3.5" />
              Admite mascotas (perros y gatos)
            </span>
          )}
        </div>
      )}
      {a.accesible && (
        <span className="pointer-events-none absolute bottom-3 right-3 z-10 rounded-full bg-[var(--terracota)] px-3 py-1 text-xs font-semibold text-white shadow-md">
          El más amplio
        </span>
      )}
    </>
  );
}

/* Foto principal + miniaturas visibles; la tira solo aparece si hay más de una foto */
function Miniaturas({ a, abrir }: { a: Apto; abrir: Props["abrir"] }) {
  const [i, setI] = useState(0);
  const tema = temas[a.id] ?? temaPorDefecto;
  const estilo = {
    "--apto-fondo": tema.fondo,
    "--apto-acento": tema.acento,
    "--apto-suave": tema.suave,
    "--apto-borde": tema.borde,
    boxShadow: "var(--shadow-soft)",
  } as CSSProperties;
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-[var(--apto-borde)] bg-[var(--apto-fondo)]" style={estilo}>
      <div aria-hidden="true" className="h-1.5 bg-[var(--apto-borde)]" />
      <div className="relative mx-3 mt-3 overflow-hidden rounded-2xl bg-[var(--apto-suave)] sm:mx-4 sm:mt-4">
        {a.fotos.length > 0 ? (
          <button type="button" onClick={() => abrir(a, i)} className="group block w-full focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--apto-acento)]" aria-label={`Ampliar foto de ${a.nombre}`}>
            <img src={a.fotos[i]!.src} alt={a.fotos[i]!.alt} loading="lazy" className={`h-72 w-full ${a.fotos.length === 1 ? "object-contain" : "object-cover"}`} />
          </button>
        ) : (
          <div className="flex h-72 w-full flex-col items-center justify-center gap-1 bg-pastel px-6 text-center">
            <span className="font-display text-3xl text-foreground">Próxima apertura</span>
            <span className="text-sm text-muted-foreground">Fotografías próximamente</span>
          </div>
        )}
        <Etiquetas a={a} />
      </div>
      {a.fotos.length > 1 && (
      <div className="grid grid-cols-4 gap-1.5 bg-background/60 p-1.5">
        {a.fotos.slice(0, 4).map((f, k) => (
          <button
            key={f.src + k}
            type="button"
            onClick={() => setI(k)}
            aria-label={`Ver foto ${k + 1}`}
            className={`relative overflow-hidden rounded-lg ${k === i ? "ring-2 ring-primary" : "opacity-80 hover:opacity-100"}`}
          >
            <img src={f.src} alt="" loading="lazy" className="h-16 w-full object-cover" />
            {k === 3 && a.fotos.length > 4 && (
              <span
                onClick={(e) => { e.stopPropagation(); abrir(a, 0); }}
                className="absolute inset-0 flex items-center justify-center bg-black/55 text-xs font-semibold text-white"
              >
                +{a.fotos.length - 4}
              </span>
            )}
          </button>
        ))}
      </div>
      )}
      <Cuerpo a={a} />
    </article>
  );
}

export function ApartamentosGaleria({ apartamentos, abrir }: Props) {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-3 lg:gap-8">
      {apartamentos.map((a) => (
        <Miniaturas key={a.id} a={a} abrir={abrir} />
      ))}
    </div>
  );
}
