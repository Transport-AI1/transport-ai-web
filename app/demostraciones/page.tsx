import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "../components/site-shell";
import { DemoGallery } from "../components/demo-gallery";
import { demos } from "../../lib/demos";

export const metadata: Metadata = {
  title: "Demostraciones de Web, IA y Software",
  description:
    "Abre y prueba las demostraciones de Transport AI: webs para restaurantes, tiendas y empresas, asistentes de inteligencia artificial, paneles y software.",
  alternates: { canonical: "/demostraciones" },
  openGraph: {
    title: "Demostraciones de Web, IA y Software | Transport AI",
    description: "Webs, asistentes de inteligencia artificial, paneles y software que puedes abrir y probar.",
    url: "/demostraciones",
    siteName: "Transport AI",
    locale: "es_ES",
    type: "website",
  },
};

export default function DemonstrationsPage() {
  return (
    <SiteShell>
      <section className="bg-blue-950 text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <h1 className="max-w-3xl text-[2.75rem] font-medium leading-[1] sm:text-[4.5rem]">Ábrelas y pruébalas</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-blue-200">{demos.length} demos de webs, asistentes y programas. Busca la que más se parece a tu negocio y tócala como si fuera tuya.</p>
        </div>
      </section>
      <section id="catalogo" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-12 sm:px-8 sm:py-16">
        <DemoGallery />
        <p className="mt-14 max-w-3xl border-t border-slate-200 pt-6 text-[15px] leading-7 text-slate-600">
          Son demostraciones: los datos, pagos y reservas pueden ser de ejemplo.
        </p>
      </section>
      <section className="bg-blue-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">¿Quieres ver una con tu negocio?</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/contacto" className="inline-flex min-h-12 items-center rounded-full bg-white px-6 font-semibold text-blue-950">Cuéntanos tu idea</Link>
            <a href="https://wa.me/34659980603?text=Hola%2C%20he%20visto%20las%20demostraciones%20de%20Transport%20AI%20y%20quiero%20informaci%C3%B3n." target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full border border-white/50 px-6 font-semibold">Escribir por WhatsApp</a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
