import { useEffect, useState } from "react";
import {
  Accessibility,
  Blinds,
  Car,
  Coffee,
  DoorOpen,
  KeyRound,
  Lock,
  MapPin,
  Navigation,
  ShoppingCart,
  SquareParking,
  Thermometer,
  Train,
  TriangleAlert,
} from "lucide-react";
import { GoogleMapEmbed } from "@/components/GoogleMapEmbed";
import { createFileRoute, Link } from "@tanstack/react-router";
import { EMPRESA } from "@/lib/empresa";
import { LanguageSelector } from "@/components/LanguageSelector";
import { LegalLinks } from "@/components/LegalLinks";

const TITULO = "Guía del viajero | Apartamentos Tórtola 10 · Granada";
const DESCRIPCION =
  "Guía del viajero de Apartamentos Tórtola 10: cómo funcionan los accesos y los aparatos del apartamento, y cómo llegar.";

export const Route = createFileRoute("/guia")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESCRIPCION },
      // Página para huéspedes: no se anuncia en el menú ni en el mapa del sitio y no se indexa.
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Guia,
});

type Video = {
  id: string;
  archivo: string;
  ancho: number;
  alto: number;
  /** Anchura máxima del vídeo en pantallas grandes (px). */
  max: number;
};

const VIDEO_PORTAL: Video = { id: "portal", archivo: "portal", ancho: 874, alto: 914, max: 400 };
const VIDEO_APARTAMENTO: Video = {
  id: "apartamento",
  archivo: "apartamento",
  ancho: 440,
  alto: 1102,
  max: 260,
};
const VIDEO_CIERRE: Video = { id: "cierre", archivo: "cierre", ancho: 440, alto: 1102, max: 260 };
const VIDEO_STORES: Video = { id: "stores", archivo: "stores", ancho: 440, alto: 1148, max: 260 };

const VIDEO_CLIMA: Video = { id: "clima", archivo: "clima", ancho: 440, alto: 1102, max: 260 };

function VideoGuia({ video, etiqueta }: { video: Video; etiqueta: string }) {
  return (
    <video
      className="w-full rounded-2xl bg-card"
      style={{ maxWidth: video.max, boxShadow: "var(--shadow-soft)" }}
      width={video.ancho}
      height={video.alto}
      poster={`/guia/${video.archivo}.jpg`}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      aria-label={etiqueta}
    >
      <source src={`/guia/${video.archivo}.mp4`} type="video/mp4" />
      {etiqueta}
    </video>
  );
}

function Paso({
  id,
  titulo,
  video,
  etiqueta,
  children,
}: {
  id: string;
  titulo: string;
  video: Video;
  etiqueta: string;
  children: React.ReactNode;
}) {
  return (
    <article id={id} className="scroll-mt-6 rounded-3xl border border-border bg-card p-5 sm:p-7">
      <div className="grid items-start gap-6 sm:grid-cols-[auto_1fr]">
        <div className="mx-auto sm:mx-0">
          <VideoGuia video={video} etiqueta={etiqueta} />
        </div>
        <div>
          <h2 className="font-display text-3xl text-foreground">{titulo}</h2>
          <div className="mt-4 space-y-4 text-base text-foreground/90">{children}</div>
        </div>
      </div>
    </article>
  );
}

function Texto({ es }: { es: React.ReactNode }) {
  return <p>{es}</p>;
}

/** Dato destacado con icono, para leer de un vistazo. */
function Dato({
  Icono,
  grande,
  children,
}: {
  Icono: typeof MapPin;
  grande: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-background/70 p-4 text-center">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
        <Icono aria-hidden="true" className="h-7 w-7 text-primary" />
      </span>
      <p className="font-display text-2xl leading-tight text-foreground">{grande}</p>
      <p className="text-sm text-muted-foreground">{children}</p>
    </div>
  );
}

function BotonMapa({ busqueda, children }: { busqueda: string; children: React.ReactNode }) {
  return (
    <a
      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(busqueda)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition-opacity hover:opacity-90"
    >
      <Navigation aria-hidden="true" className="h-4 w-4" />
      {children}
    </a>
  );
}

const MENU = [
  {
    grupo: "En el apartamento",
    opciones: [
      { id: "portal", es: "Puerta de la calle", Icono: DoorOpen },
      { id: "apartamento", es: "Puerta del apartamento", Icono: KeyRound },
      { id: "salida", es: "Al salir", Icono: Lock },
      { id: "stores", es: "Stores", Icono: Blinds },
      { id: "clima", es: "Climatización", Icono: Thermometer },
    ],
  },
  {
    grupo: "Llegada y aparcamiento",
    opciones: [
      { id: "llegada", es: "Cómo llegar", Icono: MapPin },
      { id: "aparcamiento", es: "Aparcamiento", Icono: SquareParking },
    ],
  },
];

const APARTADOS = MENU.flatMap((g) => g.opciones.map((o) => o.id));

function Guia() {
  const [elegido, setElegido] = useState("");

  // El apartado elegido va en la dirección (/guia#stores): se puede enviar el enlace directo
  // y el botón "atrás" del móvil vuelve al menú.
  useEffect(() => {
    const leer = () => {
      const hash = window.location.hash.slice(1);
      setElegido(APARTADOS.includes(hash) ? hash : "");
    };
    leer();
    window.addEventListener("hashchange", leer);
    return () => window.removeEventListener("hashchange", leer);
  }, []);

  useEffect(() => {
    if (!elegido) return;
    const bloque = document.getElementById(elegido);
    bloque?.scrollIntoView({ behavior: "smooth", block: "start" });
    bloque
      ?.querySelector("video")
      ?.play()
      .catch(() => {});
  }, [elegido]);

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
            <LanguageSelector grande />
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
            Guía del viajero
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base font-medium text-foreground/80">
            Todo lo que conviene saber para su estancia: cómo funcionan los accesos y los aparatos
            del apartamento, y cómo llegar. Su PIN de acceso se lo enviamos aparte, por mensaje.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-4xl px-6 py-10">
        <nav id="menu" aria-label="Apartados de la guía" className="scroll-mt-6 space-y-6">
          {MENU.map((g) => (
            <div key={g.grupo}>
              <p className="mb-3 text-center text-xs uppercase tracking-[0.2em] text-primary">
                {g.grupo}
              </p>
              <div
                className={`grid grid-cols-2 gap-3 ${g.opciones.length > 2 ? "sm:grid-cols-5" : ""}`}
              >
                {g.opciones.map(({ id, es, Icono }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    aria-current={elegido === id ? "true" : undefined}
                    className="flex flex-col items-center gap-1 rounded-2xl border border-border bg-card px-3 py-4 text-center text-foreground shadow-sm transition-colors hover:bg-muted aria-[current=true]:border-primary aria-[current=true]:bg-primary aria-[current=true]:text-primary-foreground"
                  >
                    <Icono aria-hidden="true" className="h-7 w-7" />
                    <span className="text-base font-semibold leading-tight">{es}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className={elegido ? "mt-8" : "hidden"}>
          <div hidden={elegido !== "portal"}>
            <Paso
              id="portal"
              titulo="1. Puerta de la calle"
              video={VIDEO_PORTAL}
              etiqueta="Teclado de la puerta de la calle: pulse las 6 cifras de su PIN y después la tecla #"
            >
              <Texto es="En el teclado de la entrada, pulse las 6 cifras de su PIN y después la tecla #." />
              <Texto es="No hace falta pulsar nada más. No pulse el timbre ni otras teclas." />
            </Paso>
          </div>

          <div hidden={elegido !== "apartamento"}>
            <Paso
              id="apartamento"
              titulo="2. Puerta de su apartamento"
              video={VIDEO_APARTAMENTO}
              etiqueta="Teclado de la puerta del apartamento: toque una tecla si está apagado, introduzca las 6 cifras y pulse el botón verde"
            >
              <Texto es="El teclado suele encenderse solo al acercarse. Si está apagado, toque cualquier tecla y espere a que se ilumine." />
              <Texto es="Introduzca las 6 cifras de su PIN y pulse el botón verde ✓." />
            </Paso>
          </div>

          <div hidden={elegido !== "salida"}>
            <Paso
              id="salida"
              titulo="Al salir"
              video={VIDEO_CIERRE}
              etiqueta="Cómo cerrar con pestillo: pulse la tecla Yale de arriba"
            >
              <Texto es="Cierre la puerta al salir. Para más seguridad y para que se eche el pestillo, pulse la tecla Yale de la parte de arriba del teclado." />
              <Texto es="Es opcional, pero recomendado." />
            </Paso>
          </div>

          <div hidden={elegido !== "stores"}>
            <Paso
              id="stores"
              titulo="Stores"
              video={VIDEO_STORES}
              etiqueta="Mando de los stores: elija el canal con las flechas laterales y suba o baje con las flechas de arriba y de abajo"
            >
              <Texto es="El mando controla los dos stores: canal 1, blackout (exterior, para dormir); canal 2, translúcido (interior, para la intimidad)." />
              <Texto es="Elija el canal con las flechas laterales. Después, la flecha de arriba sube el store y la de abajo lo baja. Con una sola pulsación sube o baja del todo." />
              <p className="text-sm text-muted-foreground">Solo funcionan los canales 1 y 2.</p>
            </Paso>
          </div>

          <div hidden={elegido !== "clima"}>
            <Paso
              id="clima"
              titulo="Climatización"
              video={VIDEO_CLIMA}
              etiqueta="Mando de la climatización: botón de encendido y flechas de arriba y abajo para la temperatura"
            >
              <aside className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
                <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Importante: no presione con fuerza los botones.</p>
                  <p className="mt-1">Basta con una ligera presión del dedo. Si presiona demasiado fuerte, el mando no responderá.</p>
                </div>
              </aside>
              <Texto es="Pulse el botón de encendido, arriba a la derecha. Se enciende una luz verde." />
              <Texto es="Elija la temperatura con las flechas de arriba y de abajo." />
              <Texto es="Para apagar, pulse otra vez el botón de encendido." />
              <p className="text-sm text-muted-foreground">
                Si la pantalla está sin luz, la primera pulsación de una flecha solo la ilumina.
              </p>
            </Paso>
          </div>

          <div hidden={elegido !== "llegada"}>
            <article
              id="llegada"
              className="scroll-mt-6 rounded-3xl border border-border bg-card p-5 sm:p-7"
            >
              <h2 className="text-center font-display text-3xl text-foreground">Cómo llegar</h2>
              <p translate="no" className="notranslate mt-1 text-center text-base text-primary">
                Calle Tórtola, 10 · Granada
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Dato Icono={Train} grande="2 min a pie">
                  Estación de tren, metro y bus del aeropuerto
                </Dato>
                <Dato Icono={ShoppingCart} grande="Justo enfrente">
                  Supermercado{" "}
                  <span translate="no" className="notranslate">
                    Covirán
                  </span>
                </Dato>
                <Dato Icono={Coffee} grande="Muy cerca">
                  Cafeterías en la{" "}
                  <span translate="no" className="notranslate">
                    calle Cisne
                  </span>
                </Dato>
                <Dato Icono={Accessibility} grande="Sin escaleras">
                  Acceso a pie de calle
                </Dato>
              </div>
              <div className="mt-5 overflow-hidden rounded-2xl border border-border">
                <GoogleMapEmbed />
              </div>
              <BotonMapa busqueda="Calle Tórtola 10, Granada">Cómo ir con Google Maps</BotonMapa>
            </article>
          </div>

          <div hidden={elegido !== "aparcamiento"}>
            <article
              id="aparcamiento"
              className="scroll-mt-6 rounded-3xl border border-border bg-card p-5 sm:p-7"
            >
              <h2 className="text-center font-display text-3xl text-foreground">Aparcamiento</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <Dato Icono={Car} grande="Garaje privado">
                  Según disponibilidad y con coste adicional. Consúltenos al reservar.
                </Dato>
                <Dato Icono={SquareParking} grande="5 min andando">
                  Parking público junto a la estación de Renfe
                </Dato>
              </div>
              <BotonMapa busqueda="Parking estación de tren de Granada">
                Ver el parking público en el mapa
              </BotonMapa>
            </article>
          </div>

          <p className="mt-6 text-center">
            <a
              href="#menu"
              className="inline-block rounded-full border border-border bg-card px-5 py-2 text-sm text-foreground transition-colors hover:bg-muted"
            >
              ↑ Volver al menú
            </a>
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-border bg-card p-6 text-center">
          <h2 className="font-display text-2xl">¿Alguna duda?</h2>
          <p className="mt-2 text-sm text-muted-foreground">Escríbanos o llámenos y le ayudamos.</p>
          <p className="mt-3 text-sm text-foreground">
            <a
              href={`tel:${EMPRESA.telefonoLink}`}
              className="font-medium text-primary hover:underline"
            >
              {EMPRESA.telefono}
            </a>
            {" · "}
            <a
              href={`mailto:${EMPRESA.email}`}
              className="font-medium text-primary hover:underline"
            >
              {EMPRESA.email}
            </a>
          </p>
        </div>
      </main>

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
        </div>
        <LegalLinks />© {new Date().getFullYear()}{" "}
        <span translate="no" className="notranslate">
          MAFERASUR, S.L.
        </span>{" "}
        ·{" "}
        <span translate="no" className="notranslate">
          Apartamentos Tórtola 10
        </span>{" "}
        · Granada
      </footer>
    </div>
  );
}
