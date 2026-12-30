import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "../components/site-shell";
import { ContadorNavidad, PrecioWeb } from "../components/oferta-web";
import { WebVideo } from "../components/web-video";

export const metadata: Metadata = {
  title: "Crea tu página web hablando",
  description: "Habla con un asistente, cuéntale cómo es tu negocio y mira cómo se crea tu web. Un solo pago, con dirección de internet incluida.",
  alternates: { canonical: "/crear-web" },
};

const pasos = [
  ["Cuentas tu negocio", "El asistente te pregunta qué haces, dónde estás y cómo te contactan."],
  ["Ves la web al momento", "Aparece al lado mientras hablas. Si algo no te gusta, pides el cambio."],
  ["La revisamos y se publica", "Una persona la mira antes de que salga a internet."],
];

export default function CrearWebPage() {
  return (
    <SiteShell>
      <section className="bg-blue-950 text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <div>
          <h1 className="max-w-3xl text-[2.75rem] font-medium leading-[1] sm:text-[4.5rem]">Cuéntalo y mira cómo se hace tu web</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-blue-200">Pagas una vez, hablas con el asistente y tu web aparece al lado. La dirección de internet y 12 meses de alojamiento van incluidos.</p>
          <p className="mt-8 text-5xl font-semibold tracking-tight"><PrecioWeb claro /></p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://crear-web.transportai.workers.dev/" className="inline-flex min-h-12 items-center rounded-full bg-white px-6 font-semibold text-blue-950">Crear mi web</a>
            <Link href="/demostraciones" className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-6 font-semibold">Ver ejemplos</Link>
          </div>
          </div>
          <ContadorNavidad />
          </div>
          <div className="mt-12"><WebVideo /></div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 sm:py-20 md:grid-cols-3">
        {pasos.map(([t, x]) => (
          <div key={t} className="border-t border-slate-400 pt-5"><h2 className="text-xl font-semibold text-slate-950">{t}</h2><p className="mt-2 leading-7 text-slate-600">{x}</p></div>
        ))}
      </section>
    </SiteShell>
  );
}
