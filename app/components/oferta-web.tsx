"use client";

import { useEffect, useState, type CSSProperties } from "react";

// La misma oferta que codigo/web.js de «Crear web»: si cambia allí, cámbiala aquí.
const INICIO = Date.parse("2026-12-30T00:00:00+01:00");
const FIN = Date.parse("2027-01-07T00:00:00+01:00");

export function PrecioWeb({ claro = false }: { claro?: boolean }) {
  const [oferta, setOferta] = useState(true);
  useEffect(() => { setOferta(Date.now() < FIN); }, []);
  if (!oferta) return <>300 €{claro && <span className="ml-2 text-lg font-normal tracking-normal text-blue-200">+ IVA (363 € en total)</span>}</>;
  return (
    <>
      <span className={`mb-3 block w-fit rounded-full px-3 py-1 text-sm font-semibold tracking-normal ${claro ? "bg-white text-blue-950" : "bg-blue-50 text-blue-800"}`}>Oferta de Navidad: -25 % hasta el 6 de enero</span>
      <s className={`mr-2 text-[0.65em] font-normal ${claro ? "text-blue-200" : "text-slate-500"}`}><span className="sr-only">Precio normal: </span>300 €</s>225 €
      {claro && <span className="ml-2 text-lg font-normal tracking-normal text-blue-200">+ IVA (272,25 € en total)</span>}
    </>
  );
}

// Los números aparecen al cargar la página en el navegador, para que siempre sean los de ese momento.
export function ContadorNavidad() {
  const [falta, setFalta] = useState<number | null>(null);
  useEffect(() => {
    const tic = () => setFalta(FIN - Date.now());
    tic();
    const t = setInterval(tic, 1000);
    return () => clearInterval(t);
  }, []);
  if (falta !== null && falta <= 0) return null;
  const s = Math.floor((falta ?? 0) / 1000);
  const partes: [string, number][] = [["días", s / 86400], ["horas", (s / 3600) % 24], ["min", (s / 60) % 60], ["seg", s % 60]];
  const avance = falta === null ? 0 : Math.min(1, Math.max(0, 1 - falta / (FIN - INICIO)));
  return (
    <div className="cn">
      <b className="cn-t">El camión de Navidad ya está en ruta</b>
      <div className="cn-n" role="timer" aria-label="Tiempo que queda de oferta">
        {partes.map(([u, v]) => <span key={u}><b>{falta === null ? "--" : String(Math.floor(v)).padStart(2, "0")}</b>{u}</span>)}
      </div>
      <div className="cn-r" aria-hidden="true" style={{ "--p": avance } as CSSProperties}>
        <svg className="cn-a" style={{ left: "22%" }} viewBox="0 0 30 46" fill="currentColor" aria-hidden="true"><path d="M15 0 25 15h-5l7 11h-6l9 13H18v7h-6v-7H0l9-13H3l7-11H5z"/></svg>
        <svg className="cn-a" style={{ left: "52%" }} viewBox="0 0 30 46" fill="currentColor" aria-hidden="true"><path d="M15 0 25 15h-5l7 11h-6l9 13H18v7h-6v-7H0l9-13H3l7-11H5z"/></svg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="cn-c" src="/marca/camion.webp" alt="" width={359} height={180} />
        <svg className="cn-g" viewBox="0 0 44 44" aria-hidden="true"><path d="M4 18h36v26H4z" fill="#0b2a66"/><path d="M1 11h42v9H1z" fill="#05163a"/><path d="M18 11h8v33h-8z" fill="#6cc5ff"/><path d="M22 11C10 11 9 1 15 1c4 0 7 6 7 10zm0 0c12 0 13-10 7-10-4 0-7 6-7 10z" fill="none" stroke="#6cc5ff" strokeWidth="3"/></svg>
      </div>
      <small className="cn-p">Cuando llegue al regalo, termina la oferta: el 6 de enero a medianoche.</small>
    </div>
  );
}
