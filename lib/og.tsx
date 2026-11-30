import { BRAND } from "@/lib/brand";

export function ogCard({
  title,
  subtitle,
  chips = [],
}: {
  title: string;
  subtitle: string;
  chips?: string[];
}) {
  const [first, ...rest] = BRAND.split(" ");
  const size = title.length > 36 ? 68 : title.length > 22 ? 84 : 100;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "linear-gradient(135deg, #f7f1e7 0%, #cfe4f2 100%)",
        color: "#2b1b14",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", fontSize: 40 }}>
        <div style={{ display: "flex", fontWeight: 700 }}>{first}</div>
        {rest.length > 0 && (
          <div style={{ display: "flex", marginLeft: 12, color: "#8b5a3c" }}>
            {rest.join(" ")}
          </div>
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: size,
            fontWeight: 700,
            lineHeight: 1.05,
            maxWidth: 1050,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 34,
            color: "#7a6658",
            maxWidth: 1000,
          }}
        >
          {subtitle}
        </div>
      </div>

      <div style={{ display: "flex" }}>
        {chips.map((c) => (
          <div
            key={c}
            style={{
              display: "flex",
              marginRight: 16,
              padding: "12px 26px",
              borderRadius: 999,
              fontSize: 26,
              background: "rgba(255,255,255,0.7)",
              border: "2px solid #bfddf0",
            }}
          >
            {c}
          </div>
        ))}
      </div>
    </div>
  );
}