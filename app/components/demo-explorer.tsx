"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { demos } from "../../lib/demos";

const lista = [
  ["transport-ai-restaurant", "Un restaurante"],
  ["transport-ai-shop", "Una tienda"],
  ["reserva-vip-demo", "Un local con reservas"],
  ["transport-ai-agente-ia", "Atender a mis clientes"],
  ["transport-ai-crm-two", "Organizar mis clientes"],
  ["transport-ai-dashboard-nine", "Ver cómo va mi empresa"],
] as const;

export function DemoExplorer() {
  const [i, setI] = useState(0);
  const d = demos.find((x) => x.id === lista[i][0]);
  if (!d) return null;
  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14">
      <div role="group" aria-label="Elige qué necesitas" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0">
        {lista.map(([id, t], n) => (
          <button key={id} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`min-h-12 shrink-0 rounded-full border px-5 text-left text-base font-medium transition-colors lg:rounded-none lg:border-0 lg:border-b lg:border-slate-200 lg:px-0 lg:py-4 lg:text-xl lg:tracking-tight ${n === i ? "border-blue-950 bg-blue-950 text-white lg:bg-white lg:text-slate-950" : "border-slate-300 bg-white text-slate-600 hover:text-slate-950 lg:text-slate-500"}`}>
            <span className="flex items-center justify-between gap-3">{t}<i aria-hidden="true" className={`hidden h-2 w-2 rounded-full bg-blue-400 transition-transform lg:block ${n === i ? "scale-100" : "scale-0"}`} /></span>
          </button>
        ))}
      </div>
      <a href={d.url} target="_blank" rel="noopener noreferrer" className="group block min-w-0" data-fijo>
        <span className="block overflow-hidden rounded-2xl bg-white shadow-[0_40px_80px_-32px_rgb(7_21_50/.38)] ring-1 ring-slate-950/10">
          <span aria-hidden="true" className="flex h-9 items-center gap-1.5 border-b border-slate-200 px-4"><i className="h-2.5 w-2.5 rounded-full bg-slate-300" /><i className="h-2.5 w-2.5 rounded-full bg-slate-300" /><i className="h-2.5 w-2.5 rounded-full bg-slate-300" /></span>
          <span className="relative block aspect-[16/10] bg-slate-100">
            {lista.map(([id], n) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={id} src={`/demos/grande/${id}.webp`} alt={n === i ? `Pantalla de inicio de ${d.nombre}` : ""} width={1600} height={1000} loading="lazy" className={`absolute inset-0 h-full w-full object-cover object-top transition duration-500 ${n === i ? "scale-100 opacity-100" : "scale-[1.02] opacity-0"}`} />
            ))}
          </span>
        </span>
        <span aria-live="polite" className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <span className="min-w-0"><b className="font-semibold text-slate-950">{d.nombre}.</b> <span className="text-slate-600">{d.texto}</span></span>
          <span className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700">Abrir demo <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
        </span>
      </a>
    </div>
  );
}
