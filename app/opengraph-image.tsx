import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Transport AI — Inteligencia artificial y automatización para empresas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const bytes = new Uint8Array(await (await fetch(new URL("./logo-og.png", import.meta.url))).arrayBuffer());
  let texto = "";
  for (let i = 0; i < bytes.length; i += 8192) texto += String.fromCharCode(...bytes.subarray(i, i + 8192));
  const logo = `data:image/png;base64,${btoa(texto)}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #05163a 0%, #0b2453 100%)",
          color: "white",
          fontFamily: "Arial",
        }}
      >
        <div style={{ display: "flex" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="" width={440} height={132} style={{ borderRadius: 16 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 980 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 68, lineHeight: 1.08, fontWeight: 800 }}><span>Webs y asistentes de IA</span><span>para tu negocio</span></div>
          <div style={{ fontSize: 29, color: "#a5c9e6" }}>Web · Agentes IA · Voz · Integraciones · Software a medida</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 22, color: "#cbd6e6" }}>
          <span>Soluciones tecnológicas para empresas</span><span>www.transportai.es</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
