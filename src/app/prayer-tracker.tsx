"use client";

import { useEffect, useMemo, useState } from "react";

type Status = "Not recorded" | "Prayed" | "Missed" | "Qada";
type RecordMap = Record<string, Status>;
const PRAYERS = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"] as const;
const PARTS = ["Fard", "Sunnah", "Witr"] as const;
const keyFor = (date: string, prayer: string, part: string) => [date, prayer, part].join("|");
const todayKey = () => {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
};
const monthKey = (date: string) => date.slice(0, 7);
const statusOptions: Status[] = ["Not recorded", "Prayed", "Missed", "Qada"];

export function PrayerTracker() {
  const [records, setRecords] = useState<RecordMap>({});
  const [date, setDate] = useState(todayKey);
  const [month, setMonth] = useState(todayKey().slice(0, 7));
  const [showSettings, setShowSettings] = useState(false);
  const [includeSunnah, setIncludeSunnah] = useState(true);
  const [includeWitr, setIncludeWitr] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("salah-sunnah-prayer-records-v1");
      if (raw) setRecords(JSON.parse(raw) as RecordMap);
    } catch {
      // Keep the tracker usable if local storage is unavailable or malformed.
    }
  }, []);

  function update(key: string, status: Status) {
    setRecords(previous => {
      const next = { ...previous };
      if (status === "Not recorded") delete next[key];
      else next[key] = status;
      try { localStorage.setItem("salah-sunnah-prayer-records-v1", JSON.stringify(next)); } catch {}
      return next;
    });
  }

  const components = useMemo(() => [
    ...PARTS.filter(part => part === "Fard" || (part === "Sunnah" && includeSunnah) || (part === "Witr" && includeWitr))
  ], [includeSunnah, includeWitr]);

  const todayStats = useMemo(() => {
    const values = PRAYERS.flatMap(prayer => components.filter(part => part !== "Witr" || prayer === "Isha").map(part => records[keyFor(date, prayer, part)] ?? "Not recorded"));
    return {
      prayed: values.filter(v => v === "Prayed").length,
      missed: values.filter(v => v === "Missed").length,
      qada: values.filter(v => v === "Qada").length,
      unrecorded: values.filter(v => v === "Not recorded").length,
      total: values.length
    };
  }, [records, date, components]);

  const days = useMemo(() => {
    const [year, m] = month.split("-").map(Number);
    const count = new Date(year, m, 0).getDate();
    const offset = new Date(year, m - 1, 1).getDay();
    return { count, offset, year, month: m };
  }, [month]);

  function daySummary(day: number) {
    const d = month + "-" + String(day).padStart(2, "0");
    const values = PRAYERS.flatMap(prayer => components.filter(part => part !== "Witr" || prayer === "Isha").map(part => records[keyFor(d, prayer, part)] ?? "Not recorded"));
    const explicit = values.filter(v => v !== "Not recorded").length;
    const prayed = values.filter(v => v === "Prayed").length;
    return { explicit, prayed, total: values.length };
  }

  function moveMonth(delta: number) {
    const [year, m] = month.split("-").map(Number);
    const next = new Date(year, m - 1 + delta, 1);
    setMonth(next.getFullYear() + "-" + String(next.getMonth() + 1).padStart(2, "0"));
  }

  return <section className="tracker-page">
    <div className="tracker-intro">
      <div><span className="eyebrow">DAILY WORSHIP</span><h2>Prayer Tracker</h2><p>Keep a private record of your salah. You control every entry.</p></div>
      <button className="tracker-secondary" onClick={() => setShowSettings(v => !v)}>Tracker settings</button>
    </div>
    {showSettings && <div className="tracker-settings">
      <label><input type="checkbox" checked={includeSunnah} onChange={e => setIncludeSunnah(e.target.checked)} /> Include Sunnah records</label>
      <label><input type="checkbox" checked={includeWitr} onChange={e => setIncludeWitr(e.target.checked)} /> Include Witr as a separate record under Isha</label>
      <p>Sunnah rak'ah presets and fiqh-specific classifications are intentionally not assumed. Configure them after a reviewed fiqh option is selected.</p>
    </div>}
    <div className="tracker-datebar">
      <label>Prayer date <input type="date" value={date} onChange={e => setDate(e.target.value)} /></label>
      <button className="tracker-secondary" onClick={() => setDate(todayKey())}>Today</button>
    </div>
    <div className="tracker-stats">
      <div><b>{todayStats.prayed}</b><span>Prayed</span></div>
      <div><b>{todayStats.missed}</b><span>Missed</span></div>
      <div><b>{todayStats.qada}</b><span>Qada</span></div>
      <div><b>{todayStats.unrecorded}</b><span>Not recorded</span></div>
    </div>
    <div className="tracker-prayers">
      {PRAYERS.map(prayer => <article className="tracker-prayer" key={prayer}>
        <h3>{prayer}</h3>
        {components.filter(part => part !== "Witr" || prayer === "Isha").map(part => {
          const key = keyFor(date, prayer, part);
          const value = records[key] ?? "Not recorded";
          return <div className="tracker-row" key={part}>
            <span>{part}{part === "Witr" ? " · separate entry" : ""}</span>
            <div className="tracker-controls">
              <label className="tracker-prayed-check">
                <input
                  type="checkbox"
                  aria-label={prayer + " " + part + " prayed"}
                  checked={value === "Prayed"}
                  onChange={e => update(key, e.target.checked ? "Prayed" : "Not recorded")}
                />
                <span>Prayed</span>
              </label>
              <select
                aria-label={prayer + " " + part + " other status"}
                value={value === "Missed" || value === "Qada" ? value : "Not recorded"}
                onChange={e => update(key, e.target.value as Status)}
              >
                <option value="Not recorded">Other status</option>
                <option value="Missed">Missed</option>
                <option value="Qada">Qada</option>
              </select>
            </div>
          </div>;
        })}
      </article>)}
    </div>
    <div className="tracker-calendar panel">
      <div className="tracker-calendar-head"><div><span className="eyebrow">HISTORY</span><h3>Monthly overview</h3></div><div className="tracker-month-nav"><button onClick={() => moveMonth(-1)} aria-label="Previous month">‹</button><b>{new Date(days.year, days.month - 1, 1).toLocaleDateString("en", { month: "long", year: "numeric" })}</b><button onClick={() => moveMonth(1)} aria-label="Next month">›</button></div></div>
      <div className="tracker-calendar-grid">{["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => <b key={day}>{day}</b>)}
        {Array.from({ length: days.offset }, (_, i) => <span key={"blank-" + i} />)}
        {Array.from({ length: days.count }, (_, i) => {
          const day = i + 1, summary = daySummary(day), selected = date === month + "-" + String(day).padStart(2, "0");
          return <button key={day} className={selected ? "selected" : ""} onClick={() => setDate(month + "-" + String(day).padStart(2, "0"))} title={summary.explicit ? summary.prayed + " prayed records; " + summary.explicit + " explicit records" : "No records"}>
            <span>{day}</span>{summary.explicit > 0 && <i className={summary.prayed === summary.total ? "complete" : "partial"} />}
          </button>;
        })}
      </div>
      <p className="tracker-legend"><i className="complete" /> All displayed components recorded as prayed <i className="partial" /> Some explicit records</p>
      <p className="tracker-disclaimer">A date with no indicator has no recorded entries. It is never automatically classified as missed.</p>
    </div>
    <p className="tracker-privacy">Your records are stored in this browser on this device. They are not synced to an account or uploaded to a server.</p>
  </section>;
}
