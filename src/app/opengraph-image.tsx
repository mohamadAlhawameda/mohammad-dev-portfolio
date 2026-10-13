import { ImageResponse } from "next/og";

export const alt = "Mohammad Alhawamdeh, Software Engineer in Toronto";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The link preview card shown on LinkedIn, Slack, iMessage and search results.
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#0a0a0b",
        color: "#eae3d4",
        fontFamily: "monospace",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          fontSize: 26,
          color: "#b6afa1",
        }}
      >
        <span style={{ color: "#c9a96e", marginRight: 16 }}>~ $</span>
        whoami
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: 2 }}>
          MOHAMMAD
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: 2 }}>
          ALHAWAMDEH
        </div>
        <div
          style={{
            width: 160,
            height: 4,
            background: "#c9a96e",
            marginTop: 36,
          }}
        />
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 26,
          color: "#b6afa1",
          letterSpacing: 3,
        }}
      >
        <span>SOFTWARE ENGINEER · TORONTO</span>
        <span style={{ color: "#e6cd98" }}>mohammadalhawamdeh.tech</span>
      </div>
    </div>,
    size,
  );
}
