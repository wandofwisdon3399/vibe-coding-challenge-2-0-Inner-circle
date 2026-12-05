// Sample data for testing SPORTSYNC. Plain data only: no database code here.
// Everything created from this file can be removed again with: node server/seed.js --remove

export const SAMPLE_STAFF = "Sample Data";
export const SAMPLE_PASSWORD = "SamplePass123!";

export const COACHES = [
  {
    name: "Rahul Nair",
    email: "coach.rahul@sample.test",
    phone: "9800000001",
    designation: "Head Coach",
    qualifications: "AFC B License",
    experience: 7,
    assignedSports: ["Football", "Basketball"],
    notes: "Leads morning conditioning and tactical drills.",
  },
  {
    name: "Priya Deshmukh",
    email: "coach.priya@sample.test",
    phone: "9800000002",
    designation: "Senior Coach",
    qualifications: "NIS Certified",
    experience: 5,
    assignedSports: ["Cricket", "Volleyball"],
    notes: "Focuses on bowling mechanics and match strategy.",
  },
  {
    name: "Vikram Kulkarni",
    email: "coach.vikram@sample.test",
    phone: "9800000003",
    designation: "Racquet Sports Coach",
    qualifications: "BAI Level 2",
    experience: 4,
    assignedSports: ["Badminton", "Tennis", "Other"],
    notes: "Footwork and agility specialist.",
  },
];

export const SCOUTS = [
  {
    name: "Meera Krishnan",
    email: "scout.meera@sample.test",
    phone: "9800000011",
    designation: "Lead Talent Scout",
    organization: "Deccan United FC",
    experience: 6,
    notes: "Scouting U-17 and U-19 trialists.",
  },
  {
    name: "Arvind Bhat",
    email: "scout.arvind@sample.test",
    phone: "9800000012",
    designation: "Regional Scout",
    organization: "Apex Sports Agency",
    experience: 3.5,
    notes: "Multi-sport academy talent evaluator.",
  },
];

// rate = the share of sessions the player attends (used to make attendance predictable).
export const PLAYERS = [
  // Football (5 Ready)
  { first: "Aarav", last: "Sharma", age: 17, sports: ["Football"], position: "Striker", rate: 0.95,
    notes: ["Excellent leadership in training sessions.", "Private: discuss fee waiver with parents."],
    achievements: [["District U-17 Top Scorer", -40], ["Player of the Month, October", -9]] },
  { first: "Vihaan", last: "Verma", age: 16, sports: ["Football"], position: "Midfielder", rate: 0.88,
    notes: ["Great passing range. Needs to work on stamina."], achievements: [["Best Midfielder, City Camp", -30]] },
  { first: "Kabir", last: "Singh", age: 15, sports: ["Football", "Basketball"], position: "Defender", rate: 0.83,
    notes: [], achievements: [] },
  { first: "Reyansh", last: "Jain", age: 17, sports: ["Football"], position: "Winger", rate: 0.90,
    notes: ["Fast counter-attacking winger."], achievements: [] },
  { first: "Aditya", last: "Nair", age: 16, sports: ["Football"], position: "Fullback", rate: 0.85,
    notes: [], achievements: [] },

  // Cricket (5 Ready, 1 Not Ready)
  { first: "Arjun", last: "Mehta", age: 18, sports: ["Cricket"], position: "Batsman", rate: 0.92,
    notes: ["Consistent run scorer."], achievements: [["Century in Inter-School Cup", -20]] },
  { first: "Rohan", last: "Gupta", age: 17, sports: ["Cricket"], position: "Bowler", rate: 0.82,
    notes: [], achievements: [] },
  { first: "Siddharth", last: "Rao", age: 17, sports: ["Cricket"], position: "All-rounder", rate: 0.90,
    notes: [], achievements: [] },
  { first: "Pranav", last: "Kulkarni", age: 16, sports: ["Cricket"], position: "Batsman", rate: 0.85,
    notes: [], achievements: [] },
  { first: "Nikhil", last: "Sinha", age: 18, sports: ["Cricket"], position: "Wicketkeeper", rate: 0.88,
    notes: [], achievements: [] },
  { first: "Ishaan", last: "Joshi", age: 14, sports: ["Cricket"], position: "All-rounder", rate: 0.55,
    notes: ["Private: attendance affected by exams."], achievements: [] },

  // Basketball (5 Ready, 1 Not Ready)
  { first: "Dev", last: "Patel", age: 16, sports: ["Basketball"], position: "Point Guard", rate: 0.90,
    notes: [], achievements: [["MVP, Hoops Junior League", -25]] },
  { first: "Harsh", last: "Joshi", age: 17, sports: ["Basketball"], position: "Shooting Guard", rate: 0.88,
    notes: [], achievements: [] },
  { first: "Aman", last: "Gill", age: 18, sports: ["Basketball"], position: "Small Forward", rate: 0.85,
    notes: [], achievements: [] },
  { first: "Zain", last: "Khan", age: 17, sports: ["Basketball"], position: "Power Forward", rate: 0.92,
    notes: [], achievements: [] },
  { first: "Kunal", last: "Deshmukh", age: 16, sports: ["Basketball"], position: "Center", rate: 0.84,
    notes: [], achievements: [] },
  { first: "Yash", last: "Nair", age: 19, sports: ["Basketball"], position: "Center", rate: 0.65,
    notes: [], achievements: [] },

  // Badminton (5 Ready, 1 Not Ready)
  { first: "Ananya", last: "Iyer", age: 15, sports: ["Badminton"], position: "Singles", rate: 0.96,
    notes: ["Strong net play. Very disciplined."], achievements: [["State Under-16 Runner-up", -35], ["District Singles Champion", -60]] },
  { first: "Diya", last: "Reddy", age: 17, sports: ["Badminton", "Tennis"], position: "Doubles", rate: 0.83,
    notes: [], achievements: [["Doubles Winner, Club Open", -15]] },
  { first: "Kavya", last: "Menon", age: 16, sports: ["Badminton"], position: "Singles", rate: 0.90,
    notes: [], achievements: [] },
  { first: "Tanvi", last: "Kulkarni", age: 17, sports: ["Badminton"], position: "Doubles", rate: 0.85,
    notes: [], achievements: [] },
  { first: "Shruti", last: "Sharma", age: 15, sports: ["Badminton"], position: "Singles", rate: 0.88,
    notes: [], achievements: [] },
  { first: "Meera", last: "Kapoor", age: 14, sports: ["Badminton"], position: "Singles", rate: 0.45,
    notes: ["Private: missed many sessions, speak to parents."], achievements: [] },

  // Tennis (5 Ready, 1 Not Ready)
  { first: "Saanvi", last: "Rao", age: 16, sports: ["Tennis"], position: "Baseline", rate: 0.85,
    notes: [], achievements: [] },
  { first: "Ira", last: "Chatterjee", age: 17, sports: ["Tennis"], position: "All-court", rate: 0.92,
    notes: [], achievements: [] },
  { first: "Myra", last: "Kapoor", age: 15, sports: ["Tennis"], position: "Singles", rate: 0.88,
    notes: [], achievements: [] },
  { first: "Rhea", last: "Sen", age: 16, sports: ["Tennis"], position: "Doubles", rate: 0.84,
    notes: [], achievements: [] },
  { first: "Aanya", last: "Bansal", age: 17, sports: ["Tennis"], position: "Baseline", rate: 0.90,
    notes: [], achievements: [] },
  { first: "Tara", last: "Bose", age: 18, sports: ["Tennis"], position: "Serve and volley", rate: 0.66,
    notes: [], achievements: [] },

  // Volleyball (5 Ready, 1 Not Ready)
  { first: "Neha", last: "Chopra", age: 17, sports: ["Volleyball"], position: "Setter", rate: 0.93,
    notes: ["Natural team captain."], achievements: [["Best Setter, Zonal Tournament", -18]] },
  { first: "Pooja", last: "Menon", age: 16, sports: ["Volleyball"], position: "Spiker", rate: 0.82,
    notes: [], achievements: [] },
  { first: "Kriti", last: "Saxena", age: 17, sports: ["Volleyball"], position: "Blocker", rate: 0.90,
    notes: [], achievements: [] },
  { first: "Nidhi", last: "Tiwari", age: 16, sports: ["Volleyball"], position: "Libero", rate: 0.85,
    notes: [], achievements: [] },
  { first: "Bhavna", last: "Chauhan", age: 18, sports: ["Volleyball"], position: "Spiker", rate: 0.88,
    notes: [], achievements: [] },
  { first: "Riya", last: "Das", age: 15, sports: ["Volleyball"], position: "Libero", rate: 0.60,
    notes: [], achievements: [] },

  // Other (5 Ready, 1 Not Ready)
  { first: "Aarohi", last: "Joshi", age: 16, sports: ["Other"], position: "Sprinter", rate: 0.92,
    notes: [], achievements: [["100m Gold, Inter-Academy Meet", -22]] },
  { first: "Vedant", last: "Kulkarni", age: 17, sports: ["Other"], position: "Swimmer", rate: 0.88,
    notes: [], achievements: [] },
  { first: "Samar", last: "Chauhan", age: 18, sports: ["Other"], position: "Table Tennis", rate: 0.85,
    notes: [], achievements: [] },
  { first: "Tanya", last: "Gupta", age: 15, sports: ["Other"], position: "Archery", rate: 0.90,
    notes: [], achievements: [] },
  { first: "Vivaan", last: "Bhatt", age: 16, sports: ["Other"], position: "Athletics", rate: 0.84,
    notes: [], achievements: [] },
  { first: "Omkar", last: "Patil", age: 17, sports: ["Other"], position: "Boxing", rate: 0.58,
    notes: [], achievements: [] },

  // Inactive
  { first: "Karan", last: "Malhotra", age: 20, sports: ["Football"], position: "Goalkeeper", rate: 0.70,
    inactive: true, reason: "Left the academy (relocated)", notes: [], achievements: [] },
  { first: "Sneha", last: "Pillai", age: 19, sports: ["Cricket"], position: "Wicketkeeper", rate: 0.50,
    inactive: true, reason: "Moved to another academy", notes: [], achievements: [] },
];

// day = days from today (negative = in the past). Players are listed by first name.
// Performance: integer score 1-10
export const MATCHES = [
  // Completed - Football
  { title: "Academy League Round 1", sport: "Football", day: -12, opponent: "Blue Eagles FC", venue: "Academy Ground", status: "Completed", result: "Won 3-1",
    players: [["Aarav", 9], ["Vihaan", 7], ["Kabir", 6], ["Reyansh", 8], ["Aditya", 8]] },
  { title: "Inter-Academy Friendly", sport: "Football", day: -6, opponent: "City Strikers", venue: "City Stadium", status: "Completed", result: "Lost 1-2",
    players: [["Aarav", 8], ["Vihaan", 7], ["Kabir", 5], ["Reyansh", 9], ["Aditya", 7]] },
  // Completed - Cricket
  { title: "T20 Practice Match", sport: "Cricket", day: -10, opponent: "Royal Colts", venue: "Academy Ground", status: "Completed", result: "Won by 24 runs",
    players: [["Arjun", 9], ["Rohan", 7], ["Siddharth", 8], ["Pranav", 7], ["Nikhil", 8], ["Ishaan", 5]] },
  { title: "Weekend Cup", sport: "Cricket", day: -4, opponent: "Green Valley CC", venue: "Green Valley Oval", status: "Completed", result: "Lost by 3 wickets",
    players: [["Arjun", 8], ["Rohan", 6], ["Siddharth", 9], ["Pranav", 8], ["Nikhil", 7]] },
  // Completed - Basketball
  { title: "Hoops Challenge", sport: "Basketball", day: -8, opponent: "Court Kings", venue: "Indoor Court", status: "Completed", result: "Won 54-48",
    players: [["Dev", 9], ["Harsh", 8], ["Aman", 7], ["Zain", 9], ["Kunal", 7], ["Yash", 6]] },
  { title: "City Hoop Clash", sport: "Basketball", day: -3, opponent: "Metro Dunkers", venue: "Indoor Court", status: "Completed", result: "Won 62-55",
    players: [["Dev", 8], ["Harsh", 7], ["Aman", 8], ["Zain", 8], ["Kunal", 8], ["Kabir", 7]] },
  // Completed - Badminton
  { title: "Doubles Open", sport: "Badminton", day: -7, opponent: "Smash Club", venue: "Indoor Arena", status: "Completed", result: "Won 2-1",
    players: [["Ananya", 10], ["Diya", 8], ["Kavya", 8], ["Tanvi", 7], ["Shruti", 8], ["Meera", 5]] },
  { title: "Club Singles Meet", sport: "Badminton", day: -3, opponent: "Feather Club", venue: "Indoor Arena", status: "Completed", result: "Lost 1-2",
    players: [["Ananya", 8], ["Diya", 6], ["Kavya", 9], ["Tanvi", 8], ["Shruti", 7]] },
  // Completed - Tennis
  { title: "Open Doubles", sport: "Tennis", day: -9, opponent: "Baseline Club", venue: "Tennis Courts", status: "Completed", result: "Won 2-0",
    players: [["Saanvi", 8], ["Ira", 9], ["Myra", 8], ["Rhea", 7], ["Aanya", 8], ["Tara", 5]] },
  { title: "Clay Court Invitational", sport: "Tennis", day: -4, opponent: "Ace Academy", venue: "Tennis Courts", status: "Completed", result: "Won 2-1",
    players: [["Saanvi", 9], ["Ira", 8], ["Myra", 7], ["Rhea", 8], ["Aanya", 9], ["Diya", 7]] },
  // Completed - Volleyball
  { title: "Spike Series Game 1", sport: "Volleyball", day: -5, opponent: "Net Ninjas", venue: "Indoor Court", status: "Completed", result: "Won 3-2",
    players: [["Neha", 9], ["Pooja", 7], ["Kriti", 8], ["Nidhi", 8], ["Bhavna", 7], ["Riya", 5]] },
  { title: "Spike Series Game 2", sport: "Volleyball", day: -2, opponent: "Beach Blasters", venue: "Indoor Court", status: "Completed", result: "Won 3-0",
    players: [["Neha", 9], ["Pooja", 9], ["Kriti", 8], ["Nidhi", 7], ["Bhavna", 8]] },
  // Completed - Other
  { title: "Multi-Sport Showcase 1", sport: "Other", day: -11, opponent: "Regional Stars", venue: "Main Arena", status: "Completed", result: "Won 4-2",
    players: [["Aarohi", 9], ["Vedant", 8], ["Samar", 7], ["Tanya", 9], ["Vivaan", 8], ["Omkar", 5]] },
  { title: "Multi-Sport Showcase 2", sport: "Other", day: -5, opponent: "State Challengers", venue: "Main Arena", status: "Completed", result: "Won 5-3",
    players: [["Aarohi", 10], ["Vedant", 8], ["Samar", 8], ["Tanya", 8], ["Vivaan", 7]] },
  // Upcoming
  { title: "League Round 2", sport: "Football", day: 2, opponent: "Blue Eagles FC", venue: "Academy Ground", status: "Upcoming",
    players: [["Aarav"], ["Vihaan"], ["Kabir"]] },
  { title: "T20 Cup Quarter Final", sport: "Cricket", day: 5, opponent: "Royal Colts", venue: "Academy Ground", status: "Upcoming",
    players: [["Arjun"], ["Rohan"], ["Ishaan"]] },
  { title: "State Qualifier", sport: "Badminton", day: 9, opponent: "State Selection Panel", venue: "State Arena", status: "Upcoming",
    players: [["Ananya"], ["Diya"], ["Meera"]] },
  { title: "Hoops Challenge Round 2", sport: "Basketball", day: 12, opponent: "Court Kings", venue: "Indoor Court", status: "Upcoming",
    players: [["Dev"], ["Yash"]] },
  // Past date but no result yet (shows the "waiting for a result" warning on the dashboard)
  { title: "Zonal Match", sport: "Volleyball", day: -1, opponent: "Zone Warriors", venue: "Indoor Court", status: "Upcoming",
    players: [["Neha"], ["Pooja"], ["Riya"]] },
  // Cancelled
  { title: "Rain-affected Tie", sport: "Tennis", day: -1, opponent: "Court Masters", venue: "Tennis Courts", status: "Cancelled",
    players: [["Saanvi"], ["Tara"]] },
];

// Small repeatable shuffle, so the same player always gets the same absent days.
function seededOrder(n, seed) {
  const order = [...Array(n).keys()];
  let x = seed * 9301 + 49297;
  for (let i = n - 1; i > 0; i--) {
    x = (x * 9301 + 49297) % 233280;
    const j = Math.floor((x / 233280) * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

// Returns { Aarav: ["Present", "Late", "Absent", ...], ... } with one status per session.
// Inactive players only have records for the first sessions (before they left).
export function buildAttendance(sessionCount) {
  const result = {};
  PLAYERS.forEach((player, index) => {
    const count = player.inactive ? Math.min(6, sessionCount) : sessionCount;
    const absences = Math.round((1 - player.rate) * count);
    const absentDays = new Set(seededOrder(count, index + 1).slice(0, absences));
    let excusedUsed = false;
    const statuses = [];
    for (let day = 0; day < count; day++) {
      if (absentDays.has(day)) {
        // Low-attendance players get one valid (Excused) absence, which is not counted against them.
        if (player.rate < 0.7 && !excusedUsed) { statuses.push("Excused"); excusedUsed = true; }
        else statuses.push("Absent");
      } else {
        statuses.push((day + index) % 5 === 0 ? "Late" : "Present");
      }
    }
    result[player.first] = statuses;
  });
  return result;
}

export function completedMatchCount(first) {
  return MATCHES.filter((m) => m.status === "Completed" && m.players.some(([name]) => name === first)).length;
}

// Attendance % = (Present + Late) / (Present + Late + Absent). Excused is ignored.
export function attendancePercent(statuses) {
  const attended = statuses.filter((s) => s === "Present" || s === "Late").length;
  const counted = attended + statuses.filter((s) => s === "Absent").length;
  return counted ? Math.round((attended / counted) * 1000) / 10 : null;
}
