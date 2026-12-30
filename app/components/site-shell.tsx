
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";

const navigation = [
  { href: "/demostraciones", label: "Demos" },
  { href: "/servicios", label: "Servicios" },
  { href: "/crear-web", label: "Crear web" },
  { href: "/presupuestos", label: "Precios" },
  { href: "/seguridad", label: "Seguridad" },
];

/* eslint-disable @next/next/no-img-element */
export function Logo() {
  return (
    <>
      <img src="/marca/camion.webp" alt="" width={359} height={180} className="h-[30px] w-auto sm:h-10" />
      <img src="/marca/nombre.webp" alt="Transport-AI" width={538} height={70} className="h-auto w-[88px] sm:w-[136px]" />
    </>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <nav aria-label="Navegación principal" className="relative mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-8">
          <Link href="/" aria-label="Transport AI, página de inicio" className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <Logo />
          </Link>
          <div className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => <Link key={item.href} href={item.href} className="whitespace-nowrap py-2 text-[15px] font-medium text-slate-700 transition hover:text-blue-700">{item.label}</Link>)}
          </div>
          <div className="flex items-center gap-2">
            <Link href="/contacto" className="inline-flex min-h-11 items-center justify-center rounded-full bg-blue-950 px-4 text-[15px] font-semibold text-white sm:px-5 transition hover:bg-blue-800">Hablemos</Link>
            <details className="group lg:hidden">
              <summary aria-label="Abrir o cerrar el menú" className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-lg border border-slate-300 text-slate-900"><Menu className="h-5 w-5 group-open:hidden" /><X className="hidden h-5 w-5 group-open:block" /></summary>
              <div className="absolute inset-x-0 top-full border-b border-slate-200 bg-white px-5 pb-5 shadow-xl sm:px-8">
                {navigation.map((item) => <Link key={item.href} href={item.href} className="block border-b border-slate-100 py-4 text-lg font-medium text-slate-900 last:border-0">{item.label}</Link>)}
              </div>
            </details>
          </div>
        </nav>
      </header>
      <main>{children}</main>
      <a href="https://wa.me/34659980603?text=Hola%20Transport%20AI%2C%20quiero%20informaci%C3%B3n%20sobre%20vuestros%20servicios." target="_blank" rel="noopener noreferrer" aria-label="Contactar con Transport AI por WhatsApp" className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#1fb958] focus:outline-none focus:ring-4 focus:ring-green-200"><MessageCircle className="h-5 w-5" /><span>WhatsApp</span></a>
      <footer className="bg-blue-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-16 md:grid-cols-3">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 rounded-lg bg-white px-3.5 py-2.5"><Logo /></Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">Desarrollo web, agentes de inteligencia artificial, automatización y software a medida para empresas de distintos sectores.</p>
            <div className="mt-5 flex flex-wrap gap-2">{["Desarrollo web", "Agentes de IA", "Automatización"].map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300">{item}</span>)}</div>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Explora Transport AI</p>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm text-slate-300">
              {navigation.map((item) => <Link key={item.href} href={item.href} className="transition hover:text-white">{item.label}</Link>)}
              <Link href="/ia-para-transporte-logistica" className="transition hover:text-white">IA para transporte y logística</Link>
              <Link href="/privacidad" className="transition hover:text-white">Política de privacidad</Link>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">¿Tienes un proyecto?</p>
            <p className="mt-4 text-lg font-semibold text-white">Álvaro Chaveinte Camargo</p>
            <p className="mt-1 text-sm text-slate-300">Fundador de Transport AI</p>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">Cuéntanos qué quieres crear, qué tareas necesitas automatizar o qué proceso de tu empresa te gustaría mejorar.</p>
            <Link href="/contacto" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-600">Hablemos de tu proyecto <ArrowUpRight className="h-4 w-4" /></Link>
            <a href="mailto:contacto@transportai.es" className="mt-4 flex items-center gap-2 text-sm text-slate-300 transition hover:text-white">contacto@transportai.es <ArrowRight className="h-3.5 w-3.5" /></a>
          </div>
        </div>
        <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-slate-300">© {new Date().getFullYear()} Transport AI. Todos los derechos reservados.</div>
      </footer>
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="mb-4 text-[15px] font-semibold text-current opacity-80">{children}</div>;
}

export function SectionHeading({ eyebrow, title, description }: { eyebrow?: string; title: string; description: string }) {
  return <div className="mb-10 max-w-3xl sm:mb-12">{eyebrow && <p className="mb-3 text-[15px] font-semibold text-blue-700">{eyebrow}</p>}<h2 className="text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-[2.75rem]">{title}</h2><p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">{description}</p></div>;
}
