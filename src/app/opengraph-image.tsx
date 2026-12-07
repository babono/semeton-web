import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const icon = await readFile(join(process.cwd(), "public/app-icon.png"));
  const iconSrc = `data:image/png;base64,${icon.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          color: "white",
          background:
            "radial-gradient(60% 70% at 100% 100%, rgba(241,225,192,0.6), rgba(241,225,192,0) 70%), linear-gradient(135deg, #5f8284, #6faa93 50%, #afaa83)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <img src={iconSrc} width={96} height={96} style={{ borderRadius: 24 }} alt="" />
          <div style={{ fontSize: 64, fontStyle: "italic", fontFamily: "serif" }}>Semeton</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            Meet your cohort,
          </div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, color: "#f1e1c0" }}>
            one circle at a time.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, opacity: 0.85 }}>
            The in-person icebreaker for classes, cohorts and teams · iPhone
          </div>
        </div>
      </div>
    ),
    size,
  );
}
