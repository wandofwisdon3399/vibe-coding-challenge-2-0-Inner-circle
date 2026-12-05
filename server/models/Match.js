import mongoose from "mongoose";

export const LEGACY_PERFORMANCE_SCORES = {
  Excellent: 9,
  Good: 7,
  Average: 5,
  "Needs Improvement": 3,
};

export function normalizePerformanceScore(value) {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 10) {
    return value;
  }
  if (typeof value === "string" && Object.hasOwn(LEGACY_PERFORMANCE_SCORES, value)) {
    return LEGACY_PERFORMANCE_SCORES[value];
  }
  return undefined;
}

// One player who took part in a match, with how they performed (1-10 score).
const participantSchema = new mongoose.Schema(
  {
    player: { type: mongoose.Schema.Types.ObjectId, ref: "Player", required: true },
    performance: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
      validate: {
        validator: (v) => normalizePerformanceScore(v) !== undefined,
        message: "Performance score must be a whole number from 1 to 10.",
      },
    },
  },
  { _id: false }
);

const matchSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    sport: { type: String, required: true, trim: true, maxlength: 80 },
    date: { type: Date, required: true },
    venue: { type: String, trim: true, default: "", maxlength: 160 },
    opponent: { type: String, trim: true, default: "", maxlength: 120 },
    status: { type: String, enum: ["Upcoming", "Completed", "Cancelled"], default: "Upcoming" },
    result: { type: String, trim: true, default: "", maxlength: 160 },
    participants: { type: [participantSchema], default: [] },
    resultRecordedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export default mongoose.model("Match", matchSchema);
