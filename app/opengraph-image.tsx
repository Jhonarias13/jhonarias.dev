import { ImageResponse } from "next/og"

export const alt = "Jhon Freiman Arias — CTO & Full-Stack Engineer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(160deg, #f7f6f3 0%, #eef3f6 55%, #e8eef4 100%)",
          color: "#1c2430",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 22,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#5b6b7c",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#2f6f8f",
            }}
          />
          jhonarias.dev
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 500,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
            }}
          >
            Jhon Freiman Arias
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#3d4d5f",
              maxWidth: 860,
              lineHeight: 1.35,
            }}
          >
            CTO & Full-Stack Engineer · AI Automation & Product Thinking
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 22,
            color: "#5b6b7c",
          }}
        >
          <div>Sabaneta, Antioquia, Colombia</div>
          <div style={{ fontFamily: "ui-monospace, monospace", fontSize: 18 }}>
            Building with real business impact
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
