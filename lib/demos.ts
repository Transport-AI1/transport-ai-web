// Catálogo único de demostraciones: lo usan la portada y /demostraciones.
// Para añadir una: captura de 960x600 en public/demos/<id>.webp y una línea aquí.

export const TIPOS = [
  "Restaurantes y ocio",
  "Tiendas y negocios",
  "Formación y personas",
  "Asistentes de IA",
  "Paneles y software",
] as const;

export type Tipo = (typeof TIPOS)[number];

export type Demo = {
  id: string;
  nombre: string;
  texto: string;
  tipo: Tipo;
  url: string;
  acceso?: boolean; // pide usuario y contraseña
};

const v = (d: string) => `https://${d}.vercel.app/`;

export const demos: Demo[] = [
  { id: "transport-ai-restaurant", nombre: "Restaurante mediterráneo", texto: "Carta digital, presentación del local y reserva de mesa.", tipo: "Restaurantes y ocio", url: v("transport-ai-restaurant") },
  { id: "reserva-vip-demo", nombre: "ReservaVIP", texto: "Reserva de salas con señal y panel para el local. Pagos simulados.", tipo: "Restaurantes y ocio", url: v("reserva-vip-demo") },

  { id: "transport-ai-shop", nombre: "Studio/Store", texto: "Tienda online con colección y bolsa de la compra.", tipo: "Tiendas y negocios", url: v("transport-ai-shop") },
  { id: "transport-ai-web-corporativa", nombre: "Web corporativa", texto: "Presentación de empresa, servicios y contacto.", tipo: "Tiendas y negocios", url: v("transport-ai-web-corporativa") },
  { id: "transport-ai-landing", nombre: "Página de captación", texto: "Una sola página pensada para que el visitante escriba.", tipo: "Tiendas y negocios", url: v("transport-ai-landing") },
  { id: "portafolio-psi-ivory", nombre: "Transport AI Vision", texto: "Soluciones de visión artificial y automatización.", tipo: "Tiendas y negocios", url: v("portafolio-psi-ivory") },

  { id: "ai-advanced-institute", nombre: "AI Advanced Institute", texto: "Centro de formación con programas, rutas y laboratorios.", tipo: "Formación y personas", url: v("ai-advanced-institute") },

  { id: "transport-ai-agente-ia", nombre: "Asistente para tu web", texto: "Responde preguntas, explica servicios y facilita el contacto.", tipo: "Asistentes de IA", url: v("transport-ai-agente-ia") },
  { id: "transport-ai-agente-voz-mu", nombre: "Agente de voz", texto: "Conversación hablada para atender y orientar a clientes.", tipo: "Asistentes de IA", url: v("transport-ai-agente-voz-mu") },
  { id: "chat-20-ai-rouge", nombre: "nexo.ai", texto: "Interfaz de chat con planes y ajustes, dentro del navegador.", tipo: "Asistentes de IA", url: v("chat-20-ai-rouge") },

  { id: "transport-ai-dashboard-nine", nombre: "Panel de empresa", texto: "Indicadores, gráficos y tareas con datos de ejemplo.", tipo: "Paneles y software", url: v("transport-ai-dashboard-nine") },
  { id: "transport-ai-crm-two", nombre: "Gestión de clientes", texto: "Contactos, oportunidades y seguimiento en un solo sitio.", tipo: "Paneles y software", url: v("transport-ai-crm-two") },
  { id: "transport-ai-automatizacion", nombre: "Automatización de procesos", texto: "Conecta tareas y avisos en un flujo que puedes probar.", tipo: "Paneles y software", url: v("transport-ai-automatizacion") },
  { id: "sentinel-ai-demo-one", nombre: "Sentinel", texto: "Simulación de revisión de comunicaciones. Datos ficticios.", tipo: "Paneles y software", url: v("sentinel-ai-demo-one") },
  { id: "transport-ai1-logistica", nombre: "Operaciones logísticas", texto: "Plataforma de incidencias y operaciones. Funciona con usuario.", tipo: "Paneles y software", url: v("transport-ai1-logistica"), acceso: true },
];

export const elige = (ids: string[], n: number) => {
  const primero = ids.map((i) => demos.find((d) => d.id === i)).filter((d): d is Demo => !!d);
  return [...primero, ...demos.filter((d) => !d.acceso && !ids.includes(d.id))].slice(0, n);
};
