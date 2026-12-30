import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, Code2, Database, Globe, Mail, PhoneCall, Workflow } from "lucide-react";
import { DemoExplorer } from "./components/demo-explorer";
import { SiteShell } from "./components/site-shell";
import { ContadorNavidad, PrecioWeb } from "./components/oferta-web";
import { WebVideo } from "./components/web-video";
import { demos, elige } from "../lib/demos";

export const metadata: Metadata = {
  title: "Transport AI | Diseño Web, Agentes de IA y Automatización",
  description:
    "Diseño de páginas web, agentes de inteligencia artificial para web y llamadas, chatbots, automatizaciones, integraciones y software a medida para empresas de todos los sectores.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Transport AI | Web, Inteligencia Artificial y Automatización",
    description:
      "Impulsa tu negocio con páginas web profesionales, agentes de IA, soluciones de voz, automatizaciones y software a medida.",
    url: "/",
    siteName: "Transport AI",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Transport AI | Web, IA y Automatización",
    description:
      "Tecnología práctica para empresas: webs, agentes de IA, llamadas y automatizaciones.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const muro = elige(["transport-ai-restaurant", "transport-ai-agente-voz-mu", "transport-ai-crm-two", "portafolio-psi-ivory", "transport-ai-shop", "transport-ai-landing", "transport-ai-dashboard-nine", "ai-advanced-institute", "transport-ai-web-corporativa", "reserva-vip-demo", "transport-ai-automatizacion", "transport-ai-agente-ia"], 12);
const columnas = [0, 1, 2, 3].map((c) => muro.filter((_, i) => i % 4 === c));

const servicios = [
  { icon: Globe, t: "Páginas web", x: "Rápidas, adaptadas al móvil y pensadas para que te escriban o te llamen." },
  { icon: Bot, t: "Asistentes de IA para tu web", x: "Responden preguntas, explican tus servicios y recogen los datos del cliente." },
  { icon: PhoneCall, t: "Agentes de voz y llamadas", x: "Atienden consultas frecuentes, apuntan solicitudes y pasan la llamada cuando hace falta." },
  { icon: Workflow, t: "Automatización de tareas", x: "Formularios, correos y documentos conectados para dejar de copiar y pegar." },
  { icon: Database, t: "CRM e integraciones", x: "La información de tus programas compatibles, junta y sin duplicados." },
  { icon: Code2, t: "Software a medida", x: "Paneles, aplicaciones internas y portales privados para tu forma de trabajar." },
];

const pasos = [
  ["Nos cuentas tu idea", "Qué hace tu negocio y qué problema quieres resolver."],
  ["Preparamos la propuesta", "Funciones, plazos y presupuesto por escrito."],
  ["Lo construimos", "Por fases y con pruebas, para que lo veas avanzar."],
  ["Lo ponemos en marcha", "Entrega y, si lo necesitas, soporte y mejoras."],
];

const precios = [
  { t: "Web profesional", p: "300 €", x: "Moderna, adaptada a móviles y personalizada con tus servicios y contacto." },
  { t: "Agente IA para tu web", p: "Desde 490 €", x: "Preparado con la información de tu negocio para responder y recoger solicitudes." },
  { t: "Reservas inteligentes", p: "Desde 690 €", x: "Atiende consultas y gestiona solicitudes de reserva desde tus canales digitales." },
  { t: "Asistente telefónico con IA", p: "Desde 790 €", x: "Agente de voz que atiende llamadas, recoge datos y las deriva cuando es necesario." },
];

const titulo = "text-[2.1rem] font-medium leading-[1.06] sm:text-[3.25rem]";
const boton = "inline-flex min-h-13 items-center justify-center rounded-full px-7 py-3.5 text-base font-semibold transition-colors";
const ancho = "mx-auto max-w-7xl px-5 sm:px-8";

export default function HomePage() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-blue-950 text-white">
        <div className={`${ancho} relative z-10 pt-16 text-center sm:pt-24`}>
          <h1 data-fijo className="mx-auto max-w-4xl text-[2.75rem] font-medium leading-[1] sm:text-[5rem]">Tu negocio, atendido y bien presentado</h1>
          <p data-fijo className="mx-auto mt-6 max-w-xl text-lg leading-8 text-blue-200 sm:text-xl">Webs, asistentes de inteligencia artificial y programas a medida para empresas.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link data-fijo href="/contacto" className={`${boton} bg-white text-blue-950 hover:bg-blue-100`}>Cuéntanos tu idea</Link>
            <Link data-fijo href="/demostraciones" className={`${boton} border border-white/30 text-white hover:border-white`}>Probar las demos</Link>
          </div>
        </div>
        <div aria-hidden="true" className="plano mt-6 h-[22rem] sm:mt-8 sm:h-[34rem]">
          <div className="muro relative left-1/2 -ml-[29rem] grid w-[58rem] max-w-none grid-cols-4 gap-4 sm:-ml-[62vw] sm:w-[124vw] sm:gap-6">
            {columnas.map((col, c) => (
              <div key={c} data-fijo className="flex h-max flex-col gap-4 sm:gap-6">
                {[...col, ...col].map((d, n) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={n} src={`/demos/${d.id}.webp`} alt="" width={960} height={600} className="aspect-[16/10] w-full rounded-lg object-cover object-top ring-1 ring-white/15 sm:rounded-xl" />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${ancho} py-20 sm:py-32`}>
        <div className="mb-10 flex flex-col gap-5 sm:mb-16 md:flex-row md:items-end md:justify-between">
          <h2 className={`${titulo} max-w-2xl text-slate-950`}>¿Qué necesitas? Pruébalo ahora mismo</h2>
          <Link href="/demostraciones" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-blue-700">Ver las {demos.length} demos <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <DemoExplorer />
      </section>

      <section className="bg-blue-950 text-white">
        <div className={`${ancho} py-20 sm:py-32`}>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end">
            <h2 className={titulo}>Cuéntalo y mira cómo se hace tu web</h2>
            <p className="text-lg leading-8 text-blue-200">Hablas con un asistente, le dices cómo es tu negocio y la web aparece al lado. Si algo no te gusta, lo pides y lo cambia. <Link href="/crear-web" className="font-semibold text-white underline underline-offset-4">Crear mi web</Link></p>
          </div>
          <div className="mt-10 grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"><WebVideo /><ContadorNavidad /></div>
        </div>
      </section>

      <section className={`${ancho} py-20 sm:py-32`}>
        <h2 className={`${titulo} max-w-3xl text-slate-950`}>Qué podemos hacer por ti</h2>
        <div className="mt-10 grid gap-x-12 md:grid-cols-2">
          {servicios.map(({ icon: Icon, t, x }) => (
            <Link key={t} href={`/contacto?proyecto=${encodeURIComponent(t)}`} className="group flex gap-5 border-t border-slate-300 py-7">
              <Icon className="mt-0.5 h-7 w-7 shrink-0 text-blue-700" strokeWidth={1.4} />
              <span className="min-w-0 flex-1"><span className="block text-xl font-semibold text-slate-950 group-hover:text-blue-700">{t}</span><span className="mt-2 block leading-7 text-slate-600">{x}</span></span>
              <ArrowRight className="mt-1.5 h-5 w-5 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-700" />
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-slate-100 text-slate-950">
        <div className="grid lg:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80" alt="Almacén logístico con estanterías" loading="lazy" className="h-72 w-full object-cover lg:h-full" />
          <div className="px-5 py-14 sm:px-8 lg:max-w-2xl lg:px-14 lg:py-24">
            <h2 className={titulo}>Nacimos en el transporte y la logística</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">Conocemos los retos de las empresas de transporte, mensajería, distribución y mudanzas: incidencias, avisos, vehículos y equipos que coordinar. Esa especialidad sigue siendo la nuestra.</p>
            <Link href="/ia-para-transporte-logistica" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-blue-950 px-7 font-semibold text-white">Ver soluciones para logística</Link>
          </div>
        </div>
      </section>

      <section className={`${ancho} py-20 sm:py-32`}>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className={`${titulo} text-slate-950`}>Precios para empezar</h2>
          <Link href="/presupuestos" className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700">Ver todos los precios <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-slate-300 ring-1 ring-slate-300 sm:grid-cols-2 xl:grid-cols-4">
          {precios.map((o) => (
            <Link key={o.t} href={o.t === "Web profesional" ? "/crear-web" : `/contacto?proyecto=${encodeURIComponent(o.t)}`} className="group flex flex-col bg-white p-7 hover:bg-blue-50">
              <span className="font-semibold text-slate-950">{o.t}</span>
              <span className="mt-4 block text-3xl font-semibold tracking-tight text-slate-950">{o.t === "Web profesional" ? <PrecioWeb /> : o.p}</span>
              <span className="mt-4 block flex-1 leading-7 text-slate-600">{o.x}</span>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-700">{o.t === "Web profesional" ? "Crear mi web" : "Consultar"} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
        <p className="mt-6 max-w-4xl text-[15px] leading-7 text-slate-600">Precios orientativos de implantación, más IVA. El mantenimiento puede contratarse desde 29 €/mes. Los asistentes telefónicos requieren un servicio recurrente desde 99 €/mes; el consumo de llamadas, telefonía y proveedores externos se calcula aparte. El presupuesto final depende del alcance y las integraciones.</p>
      </section>

      <section className="border-t border-slate-200">
        <div className={`${ancho} py-20 sm:py-32`}>
          <h2 className={`${titulo} text-slate-950`}>De la idea a tenerlo funcionando</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {pasos.map(([t, x]) => <li key={t} className="border-t border-slate-400 pt-5"><h3 className="text-xl font-semibold text-slate-950">{t}</h3><p className="mt-2 leading-7 text-slate-600">{x}</p></li>)}
          </ol>
          <p className="mt-10 max-w-3xl leading-7 text-slate-700">En cada proyecto definimos qué datos se usan, quién tiene acceso y cuándo debe intervenir una persona. <Link href="/seguridad" className="font-semibold text-blue-700 underline underline-offset-4">Cómo cuidamos la seguridad</Link></p>
        </div>
      </section>

      <div className={ancho}><hr className="border-slate-200" /></div>
      <section id="fundador" className={`${ancho} scroll-mt-20 py-20 sm:py-32`}>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16">
          <h2 className={`${titulo} text-slate-950`}>Soy Álvaro Chaveinte, fundador de Transport AI</h2>
          <div className="space-y-5 text-lg leading-8 text-slate-700">
            <p>He creado Transport AI con una idea clara: desarrollar tecnología que ayude a las empresas a resolver problemas reales y a aprovechar la inteligencia artificial.</p>
            <p>No se trata solo de una web bonita. También importa cómo responde, cómo se conectan las herramientas y qué trabajo manual te ahorra. Por eso enseño demos: para que veas cómo funcionaría antes de decidir.</p>
            <p>Cada proyecto empieza por entender el problema. La tecnología debe adaptarse a tu negocio, y no al revés.</p>
          </div>
        </div>
      </section>

      <section className="bg-blue-950 text-white">
        <div className={`${ancho} flex flex-col gap-8 py-16 sm:py-28 lg:flex-row lg:items-end lg:justify-between`}>
          <div className="max-w-2xl">
            <h2 className={titulo}>¿Qué te gustaría mejorar de tu negocio?</h2>
            <p className="mt-5 text-lg leading-8 text-blue-200">Cuéntanos tu idea y te preparamos una propuesta.</p>
            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
              <a href="mailto:contacto@transportai.es" className="inline-flex min-h-11 items-center gap-2"><Mail className="h-5 w-5" />contacto@transportai.es</a>
              <a href="tel:+34659980603" className="inline-flex min-h-11 items-center gap-2"><PhoneCall className="h-5 w-5" />659 980 603</a>
            </div>
          </div>
          <Link href="/contacto" className="inline-flex min-h-14 shrink-0 items-center justify-center rounded-full bg-white px-9 text-lg font-semibold text-blue-950">Pedir propuesta</Link>
        </div>
      </section>
    </SiteShell>
  );
}
