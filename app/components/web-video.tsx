"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function WebVideo() {
  const v = useRef<HTMLVideoElement>(null);
  const quieto = useRef(false);
  const [suena, setSuena] = useState(false);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    quieto.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) el.pause();
      else if (!quieto.current) el.play().catch(() => {});
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const cambia = () => {
    const el = v.current;
    if (!el) return;
    quieto.current = !el.paused;
    if (el.paused) el.play().catch(() => {}); else el.pause();
  };
  return (
    <div className="telon relative overflow-hidden rounded-[20px] bg-blue-900">
      <video ref={v} src="/video/crear-web.mp4" poster="/video/crear-web.webp" muted loop playsInline preload="none" onPlay={() => setSuena(true)} onPause={() => setSuena(false)} width={1280} height={720} className="block aspect-video w-full" aria-label="Animación: una web de barbería se construye mientras el dueño habla con el asistente" />
      <div className="absolute bottom-3 right-3">
      <button type="button" onClick={cambia} aria-label={suena ? "Parar el vídeo" : "Ver el vídeo"} className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-950/80 text-white">
        {suena ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
      </button>
      </div>
    </div>
  );
}
