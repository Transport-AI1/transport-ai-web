"use client";

import { useEffect, useState } from "react";

const CLAVE = "transport-ai-welcomed";

// Bienvenida: llega el camión, deja el nombre a su paso y el telón descubre la web.
export default function WelcomeScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(CLAVE) === "1") {
        setVisible(false);
        return;
      }
    } catch {
      // Sin almacenamiento se muestra una vez por visita.
    }
    const cierra = () => {
      setVisible(false);
      try {
        window.sessionStorage.setItem(CLAVE, "1");
      } catch {
        // La web funciona igual.
      }
    };
    const t = window.setTimeout(cierra, 2700);
    window.addEventListener("keydown", cierra, { once: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", cierra);
    };
  }, []);

  if (!visible) return null;

  /* eslint-disable @next/next/no-img-element */
  return (
    <div role="status" aria-label="Bienvenido a Transport AI" onClick={() => setVisible(false)} className="bienvenida fixed inset-0 z-[99999] grid place-items-center overflow-hidden bg-white px-8">
      <div className="w-full max-w-[640px]">
        <div className="flex items-center gap-[3%]">
          <img src="/marca/camion.webp" alt="" width={359} height={180} className="camion h-auto w-[45%]" />
          <img src="/marca/nombre.webp" alt="Transport-AI" width={538} height={70} className="nombre h-auto w-[52%]" />
        </div>
        <p className="saludo mt-9 text-center text-lg font-medium tracking-tight text-slate-600 sm:text-xl">Bienvenido</p>
      </div>
      <style jsx>{`
        .bienvenida { animation: telon-sube 0.75s cubic-bezier(0.76, 0, 0.24, 1) 1.9s both; }
        .camion { animation: llega 1.05s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .nombre { animation: descubre 0.8s cubic-bezier(0.65, 0, 0.35, 1) 0.45s both; }
        .saludo { animation: asoma 0.6s cubic-bezier(0.16, 1, 0.3, 1) 1s both; }
        @keyframes llega { from { transform: translateX(-75vw); } }
        @keyframes descubre { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
        @keyframes asoma { from { opacity: 0; transform: translateY(14px); } }
        @keyframes telon-sube { to { transform: translateY(-100%); visibility: hidden; } }
        @media (prefers-reduced-motion: reduce) { .bienvenida, .camion, .nombre, .saludo { animation-delay: 0ms; } }
      `}</style>
    </div>
  );
}
