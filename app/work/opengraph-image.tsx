import { ImageResponse } from "next/og";

export const alt = "Simph Tech Projects";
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
          "radial-gradient(circle at 20% 80%, rgba(226, 0, 232, 0.2) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(94, 15, 186, 0.3) 0%, transparent 50%)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        justifyContent: "center",
        width: "100%",
      }}
    >
      <div
        style={{
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* Page Title */}
        <div
          style={{
            color: "#5e0fba",
            fontSize: 28,
            fontWeight: 500,
            letterSpacing: "0.1em",
            marginBottom: 16,
            textTransform: "uppercase",
          }}
        >
          Simph Tech
        </div>

        {/* Main Heading */}
        <div
          style={{
            color: "#ffffff",
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            marginBottom: 20,
          }}
        >
          Our Projects
        </div>

        {/* Subtitle */}
        <div
          style={{
            color: "#8d8d8d",
            fontSize: 28,
            fontWeight: 400,
            maxWidth: 700,
            textAlign: "center",
          }}
        >
          Stunning visual identities & digital solutions
        </div>

        {/* Accent Line */}
        <div
          style={{
            display: "flex",
            gap: 8,
            marginTop: 40,
          }}
        >
          <div
            style={{
              backgroundColor: "#e200e8",
              borderRadius: 2,
              height: 4,
              width: 80,
            }}
          />
          <div
            style={{
              backgroundColor: "#5e0fba",
              borderRadius: 2,
              height: 4,
              width: 80,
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
