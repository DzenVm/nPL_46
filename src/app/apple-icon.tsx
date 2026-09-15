import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0f171c",
        }}
      >
        <svg width="120" height="120" viewBox="0 0 32 32">
          <polygon
            points="16,5 25.5,10.5 25.5,21.5 16,27 6.5,21.5 6.5,10.5"
            fill="none"
            stroke="#d9ac52"
            strokeWidth="2"
          />
          <circle cx="16" cy="16" r="2.6" fill="#8fc6bd" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
