import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Signal Atlas — Artemis Field Notes";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ height: "100%", width: "100%", display: "flex", background: "#10100e", color: "#e9e5d9", padding: "64px", position: "relative" }}>
      <div style={{ position: "absolute", right: "115px", top: "54px", height: "480px", width: "480px", borderRadius: "999px", background: "radial-gradient(circle at 30% 28%, #f2eddd 0 4%, transparent 4.5%), radial-gradient(circle at 62% 64%, #aaa595 0 12%, transparent 12.5%), radial-gradient(circle at 54% 42%, #c0baaa 0 17%, transparent 17.5%), linear-gradient(120deg,#efebdd,#aaa595)", boxShadow: "inset -35px -20px 55px #77726466" }} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "660px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: "18px", letterSpacing: "3px" }}><span style={{ color: "#deff28", border: "1px solid #deff28", borderRadius: "50%", width: "42px", height: "42px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: 700 }}>SA</span>SIGNAL ATLAS</div>
        <div style={{ display: "flex", flexDirection: "column" }}><span style={{ color: "#deff28", fontSize: "17px", letterSpacing: "4px" }}>ARTEMIS / FIELD GUIDE 01</span><span style={{ fontSize: "94px", lineHeight: 0.82, letterSpacing: "-5px", fontWeight: 700, marginTop: "28px" }}>MOON<br />IS NOT<br />A PLACE.</span></div>
        <span style={{ fontSize: "18px", color: "#b7b1a3" }}>A living field guide to humanity&apos;s next lunar outpost.</span>
      </div>
    </div>,
    size,
  );
}
