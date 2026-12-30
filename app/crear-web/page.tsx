import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "../components/site-shell";
import { WebVideo } from "../components/web-video";

export const metadata: Metadata = {
  title: "Creación de páginas web | Muy pronto",
  description: "Habla con un asistente, cuéntale cómo es tu negocio y mira cómo se crea tu web. Muy pronto en Transport AI.",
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
          <p className="text-[15px] font-semibold text-blue-400">Muy pronto</p>
          <h1 className="mt-3 max-w-3xl text-[2.75rem] font-medium leading-[1] sm:text-[4.5rem]">Cuéntalo y mira cómo se hace tu web</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-blue-200">Estamos terminando este servicio y todavía no se puede contratar por internet. Escríbenos y te avisamos cuando abra.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contacto" className="inline-flex min-h-12 items-center rounded-full bg-white px-6 font-semibold text-blue-950">Avísame cuando abra</Link>
            <Link href="/demostraciones" className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-6 font-semibold">Ver ejemplos</Link>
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
