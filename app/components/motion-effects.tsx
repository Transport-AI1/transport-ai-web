"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Añade animaciones de entrada al hacer scroll a todo el contenido de <main>,
// sin modificar el marcado de las páginas. Respeta "reducir movimiento".
const TARGETS = [
  "h1",
  "h2",
  "h3",
  "p",
  "article",
  "img",
  "video",
  "form",
  "li",
  "a[class*='rounded']",
  "[class*='rounded-2xl']",
  "[class*='rounded-3xl']",
].join(",");

export default function MotionEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    root.classList.add("motion-ready");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const prepare = () => {
      document.querySelectorAll<HTMLElement>(`main :is(${TARGETS})`).forEach((el) => {
        if (el.dataset.reveal) return;
        // Si un contenedor ya se anima, sus hijos se mueven con él.
        if (el.parentElement?.closest("[data-reveal]")) return;
        // Fuera: cabecera, pie, diálogos y el carrusel animado de demos.
        if (el.closest("header, footer, nav, [role='dialog'], [class*='muro'], [class*='telon'], [data-fijo]")) return;

        el.dataset.reveal = "";
        // Escalonado entre hermanos (tarjetas en rejilla, listas...).
        const siblings = el.parentElement
          ? Array.from(el.parentElement.children).filter((c) => c.tagName === el.tagName)
          : [];
        const index = Math.max(0, siblings.indexOf(el));
        el.style.setProperty("--reveal-delay", `${Math.min(index, 6) * 80}ms`);
        io.observe(el);
      });
    };

    prepare();
    const mo = new MutationObserver(() => prepare());
    const main = document.querySelector("main");
    if (main) mo.observe(main, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
