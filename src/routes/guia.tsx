import { useEffect, useState } from "react";
import { Blinds, DoorOpen, KeyRound, Lock, MapPin, SquareParking, Thermometer } from "lucide-react";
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
  tituloEn,
  video,
  etiqueta,
  children,
}: {
  id: string;
  titulo: string;
  tituloEn: string;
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
          <p className="text-sm uppercase tracking-[0.2em] text-primary">{tituloEn}</p>
          <div className="mt-4 space-y-4 text-base text-foreground/90">{children}</div>
        </div>
      </div>
    </article>
  );
}

function Texto({ es, en }: { es: React.ReactNode; en: React.ReactNode }) {
  return (
    <div>
      <p>{es}</p>
      <p className="mt-1 text-sm text-muted-foreground">{en}</p>
    </div>
  );
}

const MENU = [
  {
    grupo: "En el apartamento",
    grupoEn: "In the apartment",
    opciones: [
      { id: "portal", es: "Puerta de la calle", en: "Street door", Icono: DoorOpen },
      { id: "apartamento", es: "Puerta del apartamento", en: "Apartment door", Icono: KeyRound },
      { id: "salida", es: "Al salir", en: "When you leave", Icono: Lock },
      { id: "stores", es: "Stores", en: "Blinds", Icono: Blinds },
      { id: "clima", es: "Climatización", en: "Heating & cooling", Icono: Thermometer },
    ],
  },
  {
    grupo: "Llegada y aparcamiento",
    grupoEn: "Arrival & parking",
    opciones: [
      { id: "llegada", es: "Cómo llegar", en: "Getting here", Icono: MapPin },
      { id: "aparcamiento", es: "Aparcamiento", en: "Parking", Icono: SquareParking },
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
            Guía del viajero
          </h1>
          <p className="mt-1 text-sm uppercase tracking-[0.2em] text-primary">
            Traveller&apos;s guide
          </p>
          <p className="mx-auto mt-5 max-w-xl text-base font-medium text-foreground/80">
            Todo lo que conviene saber para su estancia: cómo funcionan los accesos y los aparatos
            del apartamento, y cómo llegar. Su PIN de acceso se lo enviamos aparte, por mensaje.
          </p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            Everything worth knowing for your stay: how the access and the appliances in the
            apartment work, and how to get here. Your access PIN is sent separately, by message.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-4xl px-6 py-10">
        <nav id="menu" aria-label="Apartados de la guía" className="scroll-mt-6 space-y-6">
          {MENU.map((g) => (
            <div key={g.grupo}>
              <p className="mb-3 text-center text-xs uppercase tracking-[0.2em] text-primary">
                {g.grupo} · {g.grupoEn}
              </p>
              <div
                className={`grid grid-cols-2 gap-3 ${g.opciones.length > 2 ? "sm:grid-cols-5" : ""}`}
              >
                {g.opciones.map(({ id, es, en, Icono }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    aria-current={elegido === id ? "true" : undefined}
                    className="flex flex-col items-center gap-1 rounded-2xl border border-border bg-card px-3 py-4 text-center text-foreground shadow-sm transition-colors hover:bg-muted aria-[current=true]:border-primary aria-[current=true]:bg-primary aria-[current=true]:text-primary-foreground"
                  >
                    <Icono aria-hidden="true" className="h-7 w-7" />
                    <span className="text-base font-semibold leading-tight">{es}</span>
                    <span className="text-xs opacity-80">{en}</span>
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
              tituloEn="Street door"
              video={VIDEO_PORTAL}
              etiqueta="Teclado de la puerta de la calle: pulse las 6 cifras de su PIN y después la tecla #"
            >
              <Texto
                es="En el teclado de la entrada, pulse las 6 cifras de su PIN y después la tecla #."
                en="On the entrance keypad, press the 6 digits of your PIN and then the # key."
              />
              <Texto
                es="No hace falta pulsar nada más. No pulse el timbre ni otras teclas."
                en="Nothing else is needed. Do not press the bell or any other key."
              />
            </Paso>
          </div>

          <div hidden={elegido !== "apartamento"}>
            <Paso
              id="apartamento"
              titulo="2. Puerta de su apartamento"
              tituloEn="Your apartment door"
              video={VIDEO_APARTAMENTO}
              etiqueta="Teclado de la puerta del apartamento: toque una tecla si está apagado, introduzca las 6 cifras y pulse el botón verde"
            >
              <Texto
                es="El teclado suele encenderse solo al acercarse. Si está apagado, toque cualquier tecla y espere a que se ilumine."
                en="The keypad normally lights up by itself as you approach. If it is off, touch any key and wait until it lights up."
              />
              <Texto
                es="Introduzca las 6 cifras de su PIN y pulse el botón verde ✓."
                en="Enter the 6 digits of your PIN and press the green ✓ button."
              />
            </Paso>
          </div>

          <div hidden={elegido !== "salida"}>
            <Paso
              id="salida"
              titulo="Al salir"
              tituloEn="When you leave"
              video={VIDEO_CIERRE}
              etiqueta="Cómo cerrar con pestillo: pulse la tecla Yale de arriba"
            >
              <Texto
                es="Cierre la puerta al salir. Para más seguridad y para que se eche el pestillo, pulse la tecla Yale de la parte de arriba del teclado."
                en="Close the door when you leave. For extra security and to lock the deadbolt, press the Yale key at the top of the keypad."
              />
              <Texto es="Es opcional, pero recomendado." en="It is optional, but recommended." />
            </Paso>
          </div>

          <div hidden={elegido !== "stores"}>
            <Paso
              id="stores"
              titulo="Stores"
              tituloEn="Blinds"
              video={VIDEO_STORES}
              etiqueta="Mando de los stores: elija el canal con las flechas laterales y suba o baje con las flechas de arriba y de abajo"
            >
              <Texto
                es="El mando controla los dos stores: canal 1, blackout (exterior, para dormir); canal 2, translúcido (interior, para la intimidad)."
                en="The remote controls both blinds: channel 1, blackout (outside, for sleeping); channel 2, translucent (inside, for privacy)."
              />
              <Texto
                es="Elija el canal con las flechas laterales. Después, la flecha de arriba sube el store y la de abajo lo baja. Con una sola pulsación sube o baja del todo."
                en="Choose the channel with the side arrows. Then the top arrow raises the blind and the bottom arrow lowers it. One press moves it all the way."
              />
              <p className="text-sm text-muted-foreground">
                Solo funcionan los canales 1 y 2. · Only channels 1 and 2 work.
              </p>
            </Paso>
          </div>

          <div hidden={elegido !== "clima"}>
            <Paso
              id="clima"
              titulo="Climatización"
              tituloEn="Heating & cooling"
              video={VIDEO_CLIMA}
              etiqueta="Mando de la climatización: botón de encendido y flechas de arriba y abajo para la temperatura"
            >
              <Texto
                es={<strong>Pulse siempre suave. Si aprieta fuerte, el mando no responde.</strong>}
                en={<strong>Always press gently. If you press hard, the control does not respond.</strong>}
              />
              <Texto
                es="Pulse el botón de encendido, arriba a la derecha. Se enciende una luz verde."
                en="Press the power button, top right. A green light comes on."
              />
              <Texto
                es="Elija la temperatura con las flechas de arriba y de abajo."
                en="Set the temperature with the up and down arrows."
              />
              <Texto
                es="Para apagar, pulse otra vez el botón de encendido."
                en="To switch off, press the power button again."
              />
              <p className="text-sm text-muted-foreground">
                Si la pantalla está sin luz, la primera pulsación de una flecha solo la ilumina. · If
                the screen is unlit, the first press of an arrow only lights it up.
              </p>
            </Paso>
          </div>

          <div hidden={elegido !== "llegada"}>
            <article
              id="llegada"
              className="scroll-mt-6 rounded-3xl border border-border bg-card p-5 sm:p-7"
            >
              <h2 className="font-display text-3xl text-foreground">Cómo llegar</h2>
              <p className="text-sm uppercase tracking-[0.2em] text-primary">Getting here</p>
              <div className="mt-4 space-y-4 text-base text-foreground/90">
                <Texto
                  es={
                    <>
                      Estamos en{" "}
                      <span translate="no" className="notranslate">
                        Calle Tórtola, 10, Granada
                      </span>
                      , en el barrio de Beiro. La estación de tren, el metro y el bus del aeropuerto
                      quedan a unos 2 minutos a pie.
                    </>
                  }
                  en="We are at Calle Tórtola 10, Granada, in the Beiro district. The train station, the metro and the airport bus are about 2 minutes away on foot."
                />
                <Texto
                  es="El acceso a los apartamentos es a pie de calle, sin escaleras."
                  en="Access to the apartments is at street level, with no stairs."
                />
                <Texto
                  es="Justo enfrente tiene un supermercado Covirán, y en la calle Cisne, muy cerca, hay varias cafeterías."
                  en="There is a Covirán supermarket right across the street, and several cafés nearby on Calle Cisne."
                />
              </div>
            </article>
          </div>

          <div hidden={elegido !== "aparcamiento"}>
            <article
              id="aparcamiento"
              className="scroll-mt-6 rounded-3xl border border-border bg-card p-5 sm:p-7"
            >
              <h2 className="font-display text-3xl text-foreground">Aparcamiento</h2>
              <p className="text-sm uppercase tracking-[0.2em] text-primary">Parking</p>
              <div className="mt-4 space-y-4 text-base text-foreground/90">
                <Texto
                  es="Disponemos de garaje privado, según disponibilidad y con coste adicional. Consúltenos al reservar."
                  en="We have a private garage, subject to availability and at an extra cost. Please ask us when you book."
                />
                <Texto
                  es="También hay un parking público junto a la estación de Renfe, a unos 5 minutos andando."
                  en="There is also a public car park next to the Renfe train station, about 5 minutes away on foot."
                />
                <p className="text-sm text-muted-foreground">
                  Iremos ampliando esta sección con más consejos para su llegada. · We will add more
                  tips for your arrival here.
                </p>
              </div>
            </article>
          </div>

          <p className="mt-6 text-center">
            <a
              href="#menu"
              className="inline-block rounded-full border border-border bg-card px-5 py-2 text-sm text-foreground transition-colors hover:bg-muted"
            >
              ↑ Volver al menú · Back to menu
            </a>
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-border bg-card p-6 text-center">
          <h2 className="font-display text-2xl">¿Alguna duda? · Any questions?</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Escríbanos o llámenos y le ayudamos. · Write or call us and we will help.
          </p>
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
