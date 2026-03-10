import React from "react";

export default function Summary({ recs, sessionId }) {
  if (!recs || recs.length === 0) {
    return (
      <div className="analytics-summary-empty">
        <p>No data for this session.</p>
      </div>
    );
  }

  const total = recs.length; // total samples / time intervals

  // angle stats
  const angles = recs.map(r => r.angle ?? 0).filter(a => typeof a === "number");
  const maxAngle = angles.length ? Math.max(...angles).toFixed(1) : "—";
  const avgAngle = angles.length
    ? (angles.reduce((s, a) => s + a, 0) / angles.length).toFixed(1)
    : "—";

  // resistance stats
  const resistances = recs.map(r => r.resistance ?? r.force ?? 0).filter(v => typeof v === "number");
  const avgRes = resistances.length
    ? (resistances.reduce((s, v) => s + v, 0) / resistances.length).toFixed(1)
    : "—";

  // duration: time between first and last record
  const dates = recs.map(r => new Date(r.date)).filter(d => !isNaN(d));
  const durationSec = dates.length >= 2
    ? Math.round((Math.max(...dates) - Math.min(...dates)) / 1000)
    : 0;
  const durationLabel = durationSec > 0
    ? `${Math.floor(durationSec / 60)}m ${durationSec % 60}s`
    : "—";

  // last record date + time
  const lastDate = dates.length
    ? new Date(Math.max(...dates))
    : null;
  const lastDateStr = lastDate
    ? lastDate.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    : "—";
  const lastTimeStr = lastDate
    ? lastDate.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
    : "—";

  const stats = [
    { label: "Session ID",    value: sessionId ?? "—" },
    { label: "Samples",       value: total },
    { label: "Duration",      value: durationLabel },
    { label: "Max Angle",     value: `${maxAngle}°` },
    { label: "Avg Angle",     value: `${avgAngle}°` },
    { label: "Avg Resistance",value: avgRes },
    { label: "Last Record",   value: lastDateStr, sub: lastTimeStr },
  ];

  return (
    <div className="analytics-summary-grid">
      {stats.map(s => (
        <div className="analytics-stat" key={s.label}>
          <div className="analytics-stat-label">{s.label}</div>
          <div className="analytics-stat-value">{s.value}</div>
          {s.sub && <div className="analytics-stat-sub">{s.sub}</div>}
        </div>
      ))}
    </div>
  );
}