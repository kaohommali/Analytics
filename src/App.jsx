import React, { useEffect, useState } from "react";
import Summary from "./components/Summary";
import AngleChart from "./components/AngleChart";
import AngleTable from "./components/AngleTable";
import { supabase } from "./supabaseClient";

export default function App() {
  const [recs, setRecs]         = useState([]);
  const [sessionId, setSessionId] = useState(null);
  const [sessions, setSessions]  = useState([]);
  const [loading, setLoading]    = useState(true);

  // ─── ALL SUPABASE CALLS UNCHANGED ─────────────────────────────────────────

  async function fetchSessions() {
    const { data, error } = await supabase
      .from("session_data")
      .select("session_id")
      .not("session_id", "is", null)
      .order("session_id", { ascending: false });

    if (error) { console.error(error); return; }

    const uniqueSessions = [...new Set(data.map(r => r.session_id))];
    setSessions(uniqueSessions);

    if (uniqueSessions.length && sessionId === null) {
      setSessionId(uniqueSessions[0]); // auto-load latest session
    } else {
      setLoading(false);
    }
  }

  async function fetchSessionData(session) {
    setLoading(true);
    const { data, error } = await supabase
      .from("session_data")
      .select("*")
      .eq("session_id", session)
      .order("date", { ascending: true });

    if (error) { console.error(error); setLoading(false); return; }
    console.log("Fetched session data:", data);
    setRecs(data || []);
    setLoading(false);
  }

  // ─────────────────────────────────────────────────────────────────────────

  useEffect(() => { fetchSessions(); }, []);
  useEffect(() => { if (sessionId !== null) fetchSessionData(sessionId); }, [sessionId]);

  const mode        = recs.length > 0 ? recs[0].mode : null;
  const sessionDate = recs.length > 0
    ? new Date(recs[0].date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    : null;

  return (
    <div className="main-page">

      {/* ── Navbar ── */}
      <nav className="main-nav">
        <div className="nav-brand">
          <span className="nav-logo">Droppy</span>
        </div>
        <div className="nav-links">
          <button className="nav-link active">Analytics</button>
        </div>
      </nav>

      {/* ── Page body ── */}
      <div className="analytics-page">

        {/* ── Header ── */}
        <div className="analytics-header">
          <div className="analytics-header-left">
            <div className="hero-tag">Session Analytics</div>
            <h1 className="analytics-title">analytics</h1>
            <p className="analytics-subtitle">
              {loading
                ? "Loading…"
                : sessionDate
                  ? `Session ${sessionId} · ${sessionDate}`
                  : sessions.length === 0
                    ? "No sessions recorded yet"
                    : "Select a session below"}
            </p>
          </div>
          {mode && !loading && (
            <div className="analytics-mode-badge">
              <span className="analytics-mode-label">Mode</span>
              <span className={`mode-pill mode-pill--${mode?.toLowerCase()}`}>{mode}</span>
            </div>
          )}
        </div>

        {/* ── Session selector ── */}
        {sessions.length > 0 && (
          <div className="session-selector-wrap">
            <div className="session-selector-label">Select Session</div>
            <select
              className="session-dropdown"
              value={sessionId ?? ""}
              onChange={e => setSessionId(Number(e.target.value))}
            >
              {sessions.map(id => (
                <option key={id} value={id}>Session #{id}</option>
              ))}
            </select>
          </div>
        )}

        {/* ── Loading state ── */}
        {loading ? (
          <div className="analytics-loading">
            <div className="analytics-loading-spinner" />
            <span>Loading session data…</span>
          </div>
        ) : recs.length === 0 ? (
          <div className="analytics-empty">
            <div className="analytics-empty-icon">📊</div>
            <p>{sessions.length === 0 ? "No sessions recorded yet." : "No data for this session."}</p>
          </div>
        ) : (
          <>
            {/* Summary */}
            <div className="analytics-card">
              <div className="analytics-card-label">Session Summary</div>
              <Summary recs={recs} sessionId={sessionId} />
            </div>

            {/* Chart */}
            <div className="analytics-card">
              <div className="analytics-card-label">Angle vs Time</div>
              <AngleChart recs={recs} />
            </div>

            {/* Table */}
            <div className="analytics-card">
              <div className="analytics-card-label">Session Data</div>
              <AngleTable recs={recs} mode={mode} />
            </div>
          </>
        )}

      </div>
    </div>
  );
}