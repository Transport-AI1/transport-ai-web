"use client";

import { useEffect, useState } from "react";

// La misma oferta que codigo/web.js de «Crear web»: si cambia allí, cámbiala aquí.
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
