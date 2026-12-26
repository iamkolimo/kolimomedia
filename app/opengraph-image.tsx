import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Kolimo Multimedia · Visual stories for brands worth watching";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function dataUri(path: string, mime: string) {
  const file = await readFile(join(process.cwd(), "public", path));
  return `data:${mime};base64,${file.toString("base64")}`;
}

export default async function OG() {
  const [logo, still] = await Promise.all([
    dataUri("logo-ink.png", "image/png"),
    dataUri("reel/portrait.jpg", "image/jpeg"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          background: "#ffb021",
          color: "#14100d",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "60px 0 60px 64px",
            width: 800,
          }}
        >
          <img src={logo} alt="" width={278} height={84} />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 104,
              lineHeight: 0.98,
              fontWeight: 700,
              letterSpacing: -5,
            }}
          >
            <span>Visual stories</span>
            <span>for brands</span>
            <span>worth watching.</span>
          </div>
        </div>
        <img src={still} alt="" width={354} height={630} />
      </div>
    ),
    { ...size }
  );
}
