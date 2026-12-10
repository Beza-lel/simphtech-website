import { ImageResponse } from "next/og";

export const alt = "Simph Tech - Creative Agency";
export const size = {
  height: 630,
  width: 1200,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        backgroundColor: "#111111",
        backgroundImage:
          "radial-gradient(circle at 20% 80%, rgba(94, 15, 186, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(0, 100, 191, 0.2) 0%, transparent 50%)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        justifyContent: "center",
        width: "100%",
      }}
    >
      {/* Logo Area */}
      <div
        style={{
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* Brand Name */}
        <div
          style={{
            color: "#ffffff",
            fontSize: 72,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            marginBottom: 20,
          }}
        >
          Simph Tech
        </div>

        {/* Tagline */}
        <div
          style={{
            color: "#8d8d8d",
            fontSize: 32,
            fontWeight: 400,
            maxWidth: 800,
            textAlign: "center",
          }}
        >
          Creative Agency for Visual Identities & Digital Solutions
        </div>

        {/* Accent Line */}
        <div
          style={{
            display: "flex",
            gap: 12,
            marginTop: 40,
          }}
        >
          <div
            style={{
              backgroundColor: "#5e0fba",
              borderRadius: 2,
              height: 4,
              width: 60,
            }}
          />
          <div
            style={{
              backgroundColor: "#0064bf",
              borderRadius: 2,
              height: 4,
              width: 60,
            }}
          />
          <div
            style={{
              backgroundColor: "#25cd80",
              borderRadius: 2,
              height: 4,
              width: 60,
            }}
          />
          <div
            style={{
              backgroundColor: "#e200e8",
              borderRadius: 2,
              height: 4,
              width: 60,
            }}
          />
          <div
            style={{
              backgroundColor: "#00e9e9",
              borderRadius: 2,
              height: 4,
              width: 60,
            }}
          />
        </div>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
