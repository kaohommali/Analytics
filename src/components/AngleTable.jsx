import React from "react";

// Time column: value is seconds elapsed since session start
function formatSeconds(val) {
  if (val == null) return "—";
  const n = Number(val);
  if (isNaN(n)) return String(val);
  const m = Math.floor(n / 60);
  const s = Math.floor(n % 60);
  return m > 0
    ? `${m}m ${String(s).padStart(2, "0")}s`
    : `${n}s`;
}

const MODE_COLORS = {
  "Normal": { bg: "rgba(255,100,0,0.12)", color: "#ff8c42" },
  "Auto":   { bg: "rgba(50,200,100,0.12)", color: "#4ecb71" },
};

export default function AngleTable({ recs, mode }) {
  if (!recs || recs.length === 0) {
    return <div className="analytics-table-empty">No session data available.</div>;
  }

  const mc = MODE_COLORS[mode] || { bg: "rgba(163,163,163,0.1)", color: "#a3a3a3" };

  return (
    <div>
      {/* Selected mode at top of section */}
      {mode && (
        <div className="table-mode-row">
          <span className="table-mode-label">Mode</span>
          <span className="mode-badge" style={{ background: mc.bg, color: mc.color, fontSize: 13, padding: "5px 14px" }}>
            {mode}
          </span>
        </div>
      )}

      <div className="analytics-table-wrap">
        <table className="analytics-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Time</th>
              <th>Angle (°)</th>
              <th>Resistance</th>
            </tr>
          </thead>
          <tbody>
            {recs.map((r, i) => (
              <tr key={r.id ?? i} className="analytics-table-row">
                <td className="mono" style={{ color: "var(--muted)", fontSize: 12 }}>{i + 1}</td>
                <td className="mono">{formatSeconds(r.time ?? r.elapsed ?? r.t)}</td>
                <td className="mono" style={{ color: "#4a9eff", fontWeight: 700 }}>
                  {r.angle != null ? `${Number(r.angle).toFixed(2)}°` : "—"}
                </td>
                <td className="mono" style={{ color: "#ff6b6b", fontWeight: 700 }}>
                  {r.resistance ?? r.force ?? "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}