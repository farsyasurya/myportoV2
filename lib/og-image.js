import { ImageResponse } from "next/og";
import profile from "@/data/profile";

export const ogSize = {
  width: 1200,
  height: 630,
};

export const ogContentType = "image/png";

const highlightSkills = ["Next.js", "React", "Node.js", "Vue.js", "TypeScript", "PostgreSQL"];

/**
 * Renders the shared 1200x630 social preview card for OpenGraph and Twitter.
 */
export function createOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #0F1117 0%, #161B2E 55%, #1E293B 100%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top brand bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 32, fontWeight: 800 }}>
            <span>MFS</span>
            <span style={{ color: "#3B82F6" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 20px",
              borderRadius: 9999,
              backgroundColor: "rgba(59, 130, 246, 0.15)",
              border: "1px solid rgba(59, 130, 246, 0.35)",
              color: "#60A5FA",
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            {profile.location}, Indonesia
          </div>
        </div>

        {/* Center hero text */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 34, fontWeight: 600, color: "#60A5FA" }}>
            {profile.job}
          </div>
          <div style={{ fontSize: 22, color: "#94A3B8", maxWidth: 920, lineHeight: 1.45 }}>
            Building end-to-end digital products from scratch to production.
          </div>
        </div>

        {/* Bottom tech pills */}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {highlightSkills.map((skill) => (
            <div
              key={skill}
              style={{
                padding: "10px 20px",
                borderRadius: 12,
                backgroundColor: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                fontSize: 20,
                color: "#E2E8F0",
                fontWeight: 500,
              }}
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...ogSize,
    }
  );
}
