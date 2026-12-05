"use client";

import { useEffect, useState } from "react";
import CalendarDatePicker from "./CalendarDatePicker.jsx";

const API_URL = "/api/squads";
const ALL_SPORTS = [
  "Football",
  "Cricket",
  "Basketball",
  "Badminton",
  "Tennis",
  "Volleyball",
  "Other",
];

const todayIST = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

const TODAY = todayIST();

function fullName(p) {
  return `${p.firstName || ""} ${p.lastName || ""}`.trim();
}

function formatAvg(avg) {
  if (avg === null || avg === undefined) return "—";
  return `${avg} / 10`;
}

function getPerformanceLabel(avg) {
  if (avg === null || avg === undefined) return "No matches";
  if (avg >= 8.5) return "Excellent";
  if (avg >= 6.5) return "Good";
  if (avg >= 4.5) return "Average";
  return "Needs Improvement";
}

export default function TrialSquadPage({ currentUser }) {
  const role = currentUser?.role || "";
  const sports = currentUser?.assignedSports || [];

  const [sport, setSport] = useState("");
  const [date, setDate] = useState(TODAY);

  const [eligibleData, setEligibleData] = useState(null);
  const [squadData, setSquadData] = useState(null);
  const [myStatusData, setMyStatusData] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedPlayerIds, setSelectedPlayerIds] = useState([]);

  // Load eligible players and squad when sport & date change
  useEffect(() => {
    if (!sport || !date || role === "player") return;

    let cancelled = false;

    async function loadData() {
      setLoading(true);
      setError("");

      try {
        const [eligibleRes, squadRes] = await Promise.all([
          fetch(
            `${API_URL}/eligible?sport=${encodeURIComponent(sport)}&date=${date}`,
            { credentials: "include" }
          ),
          fetch(
            `${API_URL}/${encodeURIComponent(sport)}/${encodeURIComponent(date)}`,
            { credentials: "include" }
          ),
        ]);

        const eligibleJson = await eligibleRes.json();
        const squadJson = await squadRes.json();

        if (!eligibleRes.ok) {
          throw new Error(eligibleJson.message || "Failed to load eligible players.");
        }
        if (!squadRes.ok) {
          throw new Error(squadJson.message || "Failed to load squad.");
        }

        if (!cancelled) {
          setEligibleData(eligibleJson);
          setSquadData(squadJson);

          // Set selected IDs from existing squad members, or auto-select suggested/available players
          const members = squadJson.members || [];
          if (squadJson._id) {
            const existingIds = members.map((m) => {
              const p = m.player || m;
              return typeof p === "object" ? String(p._id || p.id) : String(p);
            });
            setSelectedPlayerIds(existingIds);
          } else if (Array.isArray(eligibleJson.suggestedTopIds) && eligibleJson.suggestedTopIds.length > 0) {
            setSelectedPlayerIds(eligibleJson.suggestedTopIds);
          } else {
            setSelectedPlayerIds([]);
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to load squad data.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [sport, date, role]);

  // Load my squad status (for players)
  useEffect(() => {
    if (role !== "player") return;

    let cancelled = false;

    async function loadMyStatus() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`${API_URL}/my`, {
          credentials: "include",
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load squad status.");
        }

        if (!cancelled) {
          setMyStatusData(result);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to load squad status.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadMyStatus();

    return () => {
      cancelled = true;
    };
  }, [role]);

  const handleSelectToggle = (playerId) => {
    if (squadData?.locked) return;

    setSelectedPlayerIds((current) => {
      if (current.includes(playerId)) {
        return current.filter((id) => id !== playerId);
      }
      if (current.length >= 5) {
        return current; // Max 5
      }
      return [...current, playerId];
    });
  };

  const saveChanges = async () => {
    if (squadData?._id) {
      const existingMemberIds = (squadData.members || []).map((m) => {
        const p = m.player || m;
        return typeof p === "object" ? String(p._id || p.id) : String(p);
      });

      const toRemove = existingMemberIds.filter((id) => !selectedPlayerIds.includes(id));
      const toAdd = selectedPlayerIds.filter((id) => !existingMemberIds.includes(id));

      // Remove deselected players first so swapping in a full 5-player squad succeeds
      for (const playerId of toRemove) {
        const res = await fetch(`${API_URL}/${squadData._id}`, {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "remove", playerId }),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || "Failed to remove player.");
      }

      for (const playerId of toAdd) {
        const res = await fetch(`${API_URL}/${squadData._id}`, {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "add", playerId }),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || "Failed to add player.");
      }

      const res = await fetch(
        `${API_URL}/${encodeURIComponent(sport)}/${encodeURIComponent(date)}`,
        { credentials: "include" }
      );
      const json = await res.json();
      if (res.ok) {
        setSquadData(json);
        return json;
      }
      return squadData;
    }

    const res = await fetch(API_URL, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sport, date, memberIds: selectedPlayerIds }),
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Failed to create squad.");

    setSquadData(json);
    return json;
  };

  const handleSaveSquad = async () => {
    if (!sport || !date || selectedPlayerIds.length === 0) return;

    setLoading(true);
    setError("");

    try {
      await saveChanges();
    } catch (err) {
      setError(err.message || "Failed to save squad.");
    } finally {
      setLoading(false);
    }
  };

  const handleLockSquad = async () => {
    if (!sport || !date || selectedPlayerIds.length === 0) return;

    setLoading(true);
    setError("");

    try {
      const saved = await saveChanges();
      if (!saved?._id) throw new Error("Squad could not be saved before locking.");

      const res = await fetch(`${API_URL}/${saved._id}/lock`, {
        method: "POST",
        credentials: "include",
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Failed to lock squad.");

      setSquadData(json.squad || json);
    } catch (err) {
      setError(err.message || "Failed to lock squad.");
    } finally {
      setLoading(false);
    }
  };

  // Player View
  if (role === "player") {
    return (
      <section className="panel">
        <div className="section-heading">
          <div>
            <h2>{myStatusData?.squads?.length ? "Your Trial Squads" : "Trial Squad Status"}</h2>
            <p>Today&apos;s trial squad selection across your registered sports</p>
          </div>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="form-error">{error}</p>
        ) : !myStatusData?.squads?.length ? (
          <p>You are not selected for any trial squads today.</p>
        ) : (
          <ul className="players-list">
            {myStatusData.squads.map((s, i) => (
              <li key={i} className="player-row">
                <strong>{s.sport} ({s.date})</strong>
                <span className="status-pill">
                  {s.inSquad ? "✓ Selected" : "✗ Not selected"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    );
  }

  // Admin & Coach View
  if (role === "admin" || role === "coach") {
    const availableSports =
      role === "admin"
        ? ALL_SPORTS
        : sports.filter((s) => s && s.trim());

    return (
      <>
        <section className="welcome-row">
          <div>
            <div className="eyebrow">
              <span className="live-dot" /> TRIAL SELECTION
            </div>
            <h1>Trial Squad Selection</h1>
            <p>Choose up to 5 Ready players for a trial squad by sport and date.</p>
          </div>
        </section>

        <section className="panel">
          <div className="section-heading">
            <div>
              <h2>Select Squad</h2>
              <p>Players must be Ready and not marked Absent on the selected date</p>
            </div>
          </div>

          <div className="player-form-grid">
            <label>
              Sport
              <select
                value={sport}
                onChange={(e) => setSport(e.target.value)}
              >
                <option value="">Select sport...</option>
                {availableSports.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Date
              <CalendarDatePicker
                value={date}
                onChange={setDate}
                minDate={TODAY}
                allowClear={false}
                placeholder="Choose squad date"
              />
            </label>
          </div>

          {!sport ? (
            <p className="sw-muted" style={{ marginTop: "20px" }}>
              Please select a sport above to view eligible Ready players.
            </p>
          ) : loading ? (
            <p className="sw-muted" style={{ marginTop: "20px" }}>Loading eligible players...</p>
          ) : error ? (
            <p className="form-error" style={{ marginTop: "20px" }}>{error}</p>
          ) : (
            <div style={{ marginTop: "20px" }}>
              {eligibleData?.isShort && eligibleData.eligibleCount > 0 && (
                <p className="sw-muted" style={{ color: "#d97706", marginBottom: "12px" }}>
                  {!squadData?._id
                    ? `⚠️ Short squad: only ${eligibleData.eligibleCount} Ready player(s) available (fewer than 5) — all ${eligibleData.eligibleCount} are auto-selected.`
                    : `⚠️ Short squad: only ${eligibleData.eligibleCount} Ready player(s) available (fewer than 5).`}
                </p>
              )}

              {!eligibleData?.isShort && !eligibleData?.hasMoreThanFive && eligibleData?.eligibleCount === 5 && !squadData?.locked && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    flexWrap: "wrap",
                    marginBottom: "12px",
                  }}
                >
                  <p className="sw-muted" style={{ color: "#2563eb", margin: 0 }}>
                    {!squadData?._id
                      ? "✓ All 5 Ready players have been auto-selected. Would you like to lock this trial squad now?"
                      : `Saved squad loaded (${selectedPlayerIds.length}/5 selected). Adjust the selection or lock this trial squad.`}
                  </p>
                  {squadData?._id && selectedPlayerIds.length < 5 && (
                    <button
                      type="button"
                      className="secondary-button compact"
                      onClick={() => setSelectedPlayerIds(eligibleData.suggestedTopIds || [])}
                    >
                      Select All 5
                    </button>
                  )}
                </div>
              )}

              {squadData?.locked && (
                <p className="sw-muted" style={{ color: "#059669", marginBottom: "12px" }}>
                  🔒 This squad is locked (locked by {squadData.lockedBy || "Staff"}). No further changes allowed.
                </p>
              )}

              {eligibleData?.hasMoreThanFive && (
                <div
                  style={{
                    border: "1px solid rgba(255, 255, 255, 0.14)",
                    borderRadius: "12px",
                    padding: "14px 16px",
                    marginBottom: "16px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                      flexWrap: "wrap",
                      marginBottom: "10px",
                    }}
                  >
                    <div>
                      <strong>Suggested Top 5 Players</strong>
                      <p className="sw-muted" style={{ margin: "2px 0 0" }}>
                        {eligibleData.eligibleCount} Ready players available — ranked by match score. You can lock this squad or adjust the selection below.
                      </p>
                    </div>
                    {!squadData?.locked && (
                      <button
                        type="button"
                        className="secondary-button compact"
                        onClick={() => setSelectedPlayerIds(eligibleData.suggestedTopIds || [])}
                      >
                        Use Top 5 Suggested
                      </button>
                    )}
                  </div>

                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {eligibleData.players.slice(0, 5).map((p, idx) => (
                      <span key={p._id} className="status-pill">
                        #{idx + 1} {fullName(p)} ({formatAvg(p.avgScore)})
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {!eligibleData?.players || eligibleData.players.length === 0 ? (
                <p>No eligible Ready players found for {sport} on {date}.</p>
              ) : (
                <div className="players-list">
                  {eligibleData.players.map((p) => {
                    const pid = String(p._id);
                    const isSelected = selectedPlayerIds.includes(pid);

                    return (
                      <div
                        className={`player-row ${isSelected ? "selected" : ""}`}
                        key={pid}
                      >
                        <label style={{ display: "flex", alignItems: "center", gap: "12px", cursor: squadData?.locked ? "default" : "pointer", flex: 1 }}>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleSelectToggle(pid)}
                            disabled={squadData?.locked}
                          />
                          <span className="player-info">
                            <strong>{fullName(p)}</strong>
                            <span>
                              {p.playerId} · {p.position || "No position"} · Age {p.age}
                            </span>
                          </span>
                        </label>

                        <div className="player-status">
                          <span className="status-pill">{getPerformanceLabel(p.avgScore)}</span>
                          <span className="player-position">
                            Avg: {formatAvg(p.avgScore)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <div style={{ display: "flex", gap: "12px", marginTop: "20px", flexWrap: "wrap" }}>
                {!squadData?.locked && (
                  <button
                    className="primary-button"
                    onClick={handleSaveSquad}
                    disabled={loading || selectedPlayerIds.length === 0}
                  >
                    {loading
                      ? "Saving..."
                      : squadData?._id
                      ? `Save Changes (${selectedPlayerIds.length}/5)`
                      : `Save Squad (${selectedPlayerIds.length}/5)`}
                  </button>
                )}

                {!squadData?.locked && selectedPlayerIds.length > 0 && (
                  <button
                    className="secondary-button"
                    onClick={handleLockSquad}
                    disabled={loading}
                  >
                    Lock Squad Permanently
                  </button>
                )}
              </div>
            </div>
          )}
        </section>
      </>
    );
  }

  // Scout View
  if (role === "scout") {
    const scoutSquadMembers = squadData?.members || [];

    return (
      <section className="panel">
        <div className="section-heading">
          <div>
            <h2>Ready Player Squads</h2>
            <p>Viewing trial squads for scouting</p>
          </div>
        </div>

        <div className="player-form-grid" style={{ marginBottom: "20px" }}>
          <label>
            Sport
            <select
              value={sport}
              onChange={(e) => setSport(e.target.value)}
            >
              <option value="">Select sport...</option>
              {ALL_SPORTS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>

          <label>
            Date
            <CalendarDatePicker
              value={date}
              onChange={setDate}
              allowClear={false}
              placeholder="Choose squad date"
            />
          </label>
        </div>

        {!sport ? (
          <p className="sw-muted">Select a sport and date to view squads.</p>
        ) : loading ? (
          <p className="sw-muted">Loading squad...</p>
        ) : error ? (
          <p className="form-error">{error}</p>
        ) : (
          <>
            {squadData?.isShort && scoutSquadMembers.length > 0 && (
              <p className="sw-muted" style={{ color: "#d97706", marginBottom: "12px" }}>
                ⚠️ Squad is short: only {scoutSquadMembers.length} player(s) (fewer than 5).
              </p>
            )}

            {scoutSquadMembers.length === 0 ? (
              <p>No trial squad selected for {sport} on {date}.</p>
            ) : (
              <div className="players-list">
                {scoutSquadMembers.map((m, idx) => {
                  const player = m.player || {};
                  const key = player._id || player.playerId || `member-${idx}`;

                  return (
                    <div className="player-row" key={key}>
                      <div className="player-info">
                        <strong>{fullName(player)}</strong>
                        <span>
                          {player.playerId} · {player.sport || sport} · Age {player.age || "—"}
                        </span>
                        <small>
                          Avg Score: {formatAvg(m.avgScore)}{" "}
                          ({getPerformanceLabel(m.avgScore)})
                        </small>
                      </div>

                      <span className="status-pill">
                        {m.avgScore !== null && m.avgScore !== undefined ? "✓ Ready" : "Ready"}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </section>
    );
  }

  return null;
}