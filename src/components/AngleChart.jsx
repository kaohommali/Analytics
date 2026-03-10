import React from "react";
import {
  ResponsiveContainer, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from "recharts";

function formatSeconds(val) {
  if (val == null) return "";
  const n = Number(val);
  if (isNaN(n)) return String(val);
  const m = Math.floor(n / 60);
  const s = Math.floor(n % 60);
  return m > 0 ? `${m}m${String(s).padStart(2,"0")}s` : `${n}s`;
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "rgba(40,40,40,0.95)",
      border: "1px solid rgba(180,180,180,0.2)",
      borderRadius: 8, padding: "10px 14px", fontSize: 13,
    }}>
      <p style={{ color: "#a3a3a3", margin: "0 0 6px", fontSize: 11 }}>{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} style={{ margin: "2px 0", color: p.color, fontFamily: "DM Mono, monospace", fontWeight: 700 }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
};

export default function AngleChart({ recs }) {
  if (!recs || recs.length === 0) {
    return <div className="analytics-chart-empty">No data to display.</div>;
  }

  const chartData = recs.map(r => ({
    time: formatSeconds(r.time ?? r.elapsed ?? r.t),
    // use whichever field the backend sends — angle for blue, resistance/force for red
    angle:      r.angle != null ? Number(Number(r.angle).toFixed(2)) : null,
    resistance: r.resistance ?? r.force ?? null,
  }));

  return (
    <div className="analytics-chart-box">
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={chartData} margin={{ top: 8, right: 20, left: 0, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
          <XAxis
            dataKey="time"
            tick={{ fill: "#a3a3a3", fontSize: 11 }}
            tickLine={false}
            axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fill: "#a3a3a3", fontSize: 11 }}
            tickLine={false}
            axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: 13, color: "#d5d5d5", paddingTop: 8 }}
          />
          {/* Blue line — Angle (°) */}
          <Line
            type="monotone"
            dataKey="angle"
            name="Angle (°)"
            stroke="#4a9eff"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "#4a9eff" }}
          />
          {/* Red line — Resistance / Force */}
          <Line
            type="monotone"
            dataKey="resistance"
            name="Resistance"
            stroke="#ff4444"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "#ff4444" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}