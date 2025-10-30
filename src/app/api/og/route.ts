import { ImageResponse } from "next/og";
export const runtime = "edge";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get("title") ?? "Rahul — Mission Control").slice(0, 120);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b0c0f",
          color: "#e7e9ee",
          padding: "48px",
          fontSize: 40,
        }}
      >
        <div style={{ fontSize: 20, color: "#9aa3b2" }}>Case Study</div>
        <div style={{ fontWeight: 600, lineHeight: 1.1 }}>{title}</div>
        <div
          style={{
            fontSize: 16,
            color: "#9aa3b2",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#7aa2ff",
            }}
          />
          Rahul — Mission Control
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
