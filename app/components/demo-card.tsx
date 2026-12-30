import { ArrowUpRight, LockKeyhole } from "lucide-react";
import type { Demo } from "../../lib/demos";

export function DemoCard({ demo, grande = false }: { demo: Demo; grande?: boolean }) {
  return (
    <a href={demo.url} target="_blank" rel="noopener noreferrer" className={`group block min-w-0 ${grande ? "sm:col-span-2 sm:row-span-2" : ""}`}>
      <span className="block overflow-hidden rounded-xl bg-slate-200 ring-1 ring-black/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/demos/${demo.id}.webp`} alt={`Pantalla de inicio de ${demo.nombre}`} width={960} height={600} loading="lazy" className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]" />
      </span>
      <span className="mt-3 flex items-start justify-between gap-3">
        <span className={`font-semibold text-slate-950 group-hover:text-blue-700 ${grande ? "text-xl" : "text-[17px]"}`}>{demo.nombre}</span>
        {demo.acceso ? <LockKeyhole className="mt-1 h-4 w-4 shrink-0 text-slate-500" /> : <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-blue-700 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
      </span>
      <span className="mt-1 block text-[15px] leading-6 text-slate-600">{demo.texto}</span>
    </a>
  );
}
