import { ImageResponse } from "next/og";
import { getProjectBySlug } from "@/lib/projects";

export const alt = "Harshith Krovi — Project";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  const title = project?.title ?? "Harshith Krovi";
  const tag = project?.tag ?? "Product Manager";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#000000",
          color: "#F5F5F5",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 24,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "rgba(245,245,245,0.5)",
            marginBottom: 24,
            display: "flex",
          }}
        >
          {tag}
        </div>
        <div
          style={{
            fontSize: 88,
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: -1,
            display: "flex",
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 22,
            color: "rgba(245,245,245,0.5)",
            letterSpacing: 2,
            display: "flex",
          }}
        >
          HK.PORTFOLIO
        </div>
      </div>
    ),
    { ...size }
  );
}
