import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt = siteConfig.titleDefault;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const fontsDir = path.join(process.cwd(), "src/assets/fonts");
  const [regular, semibold] = await Promise.all([
    readFile(path.join(fontsDir, "work-sans-400.ttf")),
    readFile(path.join(fontsDir, "work-sans-600.ttf")),
  ]);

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
          background:
            "linear-gradient(160deg, #0f171c 0%, #12181d 55%, #16221f 100%)",
          color: "#eef1ee",
          fontFamily: "Work Sans",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 26,
            fontWeight: 600,
            color: "#e7c893",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#d9ac52",
            }}
          />
          Strategia turowa · jeden gracz
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 60,
            fontWeight: 600,
            lineHeight: 1.15,
          }}
        >
          <div style={{ display: "flex" }}>Jedna osada. Dekady rozwoju.</div>
          <div style={{ display: "flex" }}>Żadnego przeciwnika po drugiej</div>
          <div style={{ display: "flex" }}>stronie ekranu.</div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#a7b0ad",
          }}
        >
          <div>Przeglądarkowa gra strategiczna, bez instalacji</div>
          <div style={{ color: "#8fc6bd" }}>{siteConfig.domain}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Work Sans", data: regular, weight: 400, style: "normal" },
        { name: "Work Sans", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}
