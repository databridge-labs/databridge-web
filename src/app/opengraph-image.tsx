import { ImageResponse } from "next/og";
export const alt = "DataBridge — Open-source data integration engine";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#1C1C1C",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        color: "#FAFAFA",
        borderLeft: "14px solid #2563EB",
      }}
    >
      <div style={{ fontSize: 30, color: "#60A5FA", display: "flex" }}>
        DataBridge Labs
      </div>
      <div
        style={{
          fontSize: 76,
          letterSpacing: -4,
          lineHeight: 1.1,
          display: "flex",
          flexDirection: "column",
          marginTop: 24,
        }}
      >
        <span>Your data.</span>
        <span>Your pipelines.</span>
        <span style={{ color: "#60A5FA" }}>Your infrastructure.</span>
      </div>
      <div style={{ fontSize: 30, color: "#A1A1A1", marginTop: 40 }}>
        Open-source data integration engine
      </div>
    </div>,
    size,
  );
}
