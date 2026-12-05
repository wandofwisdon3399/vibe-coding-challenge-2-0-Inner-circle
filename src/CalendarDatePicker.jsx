"use client";

import { useEffect, useRef, useState } from "react";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const SHORT_MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function todayIST() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function parseViewDate(value, mode) {
  if (mode === "month" && /^\d{4}-\d{2}$/.test(value || "")) {
    const [y, m] = value.split("-").map(Number);
    return new Date(y, m - 1, 1);
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(value || "")) {
    return new Date(`${value}T12:00:00`);
  }
  return new Date();
}

export default function CalendarDatePicker({
  value,
  onChange,
  placeholder = "Choose date",
  minDate = "",
  allowClear = true,
  mode = "date",
}) {
  const rootRef = useRef(null);
  const selected = parseViewDate(value, mode);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() => new Date(selected.getFullYear(), selected.getMonth(), 1));

  useEffect(() => {
    if (!open) return undefined;

    function handleOutside(event) {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    function handleKey(event) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  function toggleOpen() {
    if (!open) {
      const base = parseViewDate(value, mode);
      setView(new Date(base.getFullYear(), base.getMonth(), 1));
    }
    setOpen((v) => !v);
  }

  const year = view.getFullYear();
  const month = view.getMonth();
  const today = todayIST();
  const currentYear = Number(today.slice(0, 4));
  const years = Array.from({ length: 41 }, (_, i) => currentYear - 30 + i);

  function chooseDay(day) {
    const mm = String(month + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    const iso = `${year}-${mm}-${dd}`;
    if (minDate && iso < minDate) return;
    onChange(iso);
    setOpen(false);
  }

  function chooseMonth(mIndex) {
    const mm = String(mIndex + 1).padStart(2, "0");
    onChange(`${year}-${mm}`);
    setOpen(false);
  }

  const displayLabel = (() => {
    if (!value) return placeholder;
    if (mode === "month" && /^\d{4}-\d{2}$/.test(value)) {
      return selected.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
    }
    return selected.toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" });
  })();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);

  return (
    <div className="calendar-picker" ref={rootRef}>
      <button
        type="button"
        className="calendar-trigger"
        onClick={toggleOpen}
        aria-expanded={open}
      >
        <span>{displayLabel}</span>
        <span aria-hidden="true">▦</span>
      </button>

      {open && (
        <div className="calendar-popover">
          {mode === "month" ? (
            <>
              <div className="calendar-header">
                <button type="button" aria-label="Previous year" onClick={() => setView(new Date(year - 1, month, 1))}>‹</button>
                <strong>{year}</strong>
                <button type="button" aria-label="Next year" onClick={() => setView(new Date(year + 1, month, 1))}>›</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "6px" }}>
                {SHORT_MONTHS.map((label, idx) => {
                  const ym = `${year}-${String(idx + 1).padStart(2, "0")}`;
                  const isSelected = value === ym;
                  return (
                    <button
                      type="button"
                      key={label}
                      className={isSelected ? "selected" : ""}
                      style={{
                        border: 0,
                        borderRadius: "8px",
                        padding: "9px 6px",
                        background: isSelected ? "#d92e4b" : "transparent",
                        color: isSelected ? "#fff" : "#eee5ee",
                        font: "inherit",
                        fontSize: "12px",
                        fontWeight: isSelected ? 700 : 400,
                        cursor: "pointer",
                      }}
                      onClick={() => chooseMonth(idx)}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
              <div className="calendar-footer">
                <button
                  type="button"
                  onClick={() => {
                    const ym = today.slice(0, 7);
                    onChange(ym);
                    setOpen(false);
                  }}
                >
                  This month
                </button>
                {allowClear && (
                  <button type="button" onClick={() => { onChange(""); setOpen(false); }}>
                    Clear
                  </button>
                )}
              </div>
            </>
          ) : (
            <>
              <div className="calendar-header" style={{ gap: "6px" }}>
                <button type="button" aria-label="Previous month" onClick={() => setView(new Date(year, month - 1, 1))}>‹</button>
                <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
                  <select
                    aria-label="Month"
                    value={month}
                    onChange={(e) => setView(new Date(year, Number(e.target.value), 1))}
                    style={{
                      background: "#34232c",
                      color: "#fff",
                      border: 0,
                      borderRadius: "6px",
                      padding: "4px 6px",
                      fontSize: "12px",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {MONTHS.map((mName, idx) => (
                      <option key={mName} value={idx}>{mName}</option>
                    ))}
                  </select>
                  <select
                    aria-label="Year"
                    value={year}
                    onChange={(e) => setView(new Date(Number(e.target.value), month, 1))}
                    style={{
                      background: "#34232c",
                      color: "#fff",
                      border: 0,
                      borderRadius: "6px",
                      padding: "4px 6px",
                      fontSize: "12px",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {years.map((y) => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>
                <button type="button" aria-label="Next month" onClick={() => setView(new Date(year, month + 1, 1))}>›</button>
              </div>
              <div className="calendar-grid calendar-weekdays">
                {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => <span key={d}>{d}</span>)}
              </div>
              <div className="calendar-grid">
                {cells.map((day, i) => {
                  if (!day) return <span key={`blank-${i}`} />;
                  const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                  const isDisabled = Boolean(minDate && iso < minDate);
                  const isSelected = value === iso;
                  const isToday = iso === today;
                  return (
                    <button
                      type="button"
                      key={iso}
                      disabled={isDisabled}
                      className={isSelected ? "selected" : ""}
                      style={{
                        opacity: isDisabled ? 0.3 : 1,
                        cursor: isDisabled ? "not-allowed" : "pointer",
                        outline: isToday && !isSelected ? "1px solid rgba(239, 64, 91, 0.55)" : undefined,
                      }}
                      onClick={() => chooseDay(day)}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
              <div className="calendar-footer">
                <button
                  type="button"
                  disabled={Boolean(minDate && today < minDate)}
                  onClick={() => {
                    onChange(today);
                    setOpen(false);
                  }}
                >
                  Today
                </button>
                {allowClear && (
                  <button type="button" onClick={() => { onChange(""); setOpen(false); }}>
                    Clear
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
