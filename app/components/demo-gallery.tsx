"use client";

import { useState } from "react";
import { demos, TIPOS, type Tipo } from "../../lib/demos";
import { DemoCard } from "./demo-card";

export function DemoGallery() {
  const [tipo, setTipo] = useState<Tipo | "Todas">("Todas");
  const lista = tipo === "Todas" ? demos : demos.filter((d) => d.tipo === tipo);
  return (
    <>
      <div role="group" aria-label="Filtrar demos" className="flex flex-wrap gap-2">
        {(["Todas", ...TIPOS] as const).map((t) => {
          const n = t === "Todas" ? demos.length : demos.filter((d) => d.tipo === t).length;
          if (!n) return null;
          return (
            <button key={t} type="button" aria-pressed={tipo === t} onClick={() => setTipo(t)} className={`min-h-11 rounded-full border px-4 text-[15px] font-medium transition ${tipo === t ? "border-blue-950 bg-blue-950 text-white" : "border-slate-300 bg-white text-slate-800 hover:border-slate-950"}`}>
              {t} <span className={tipo === t ? "text-blue-200" : "text-slate-500"}>{n}</span>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="sr-only">{lista.length} demos</p>
      <div className="mt-9 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {lista.map((d) => <DemoCard key={d.id} demo={d} />)}
      </div>
    </>
  );
}
