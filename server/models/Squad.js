import mongoose from "mongoose";

const squadMemberSchema = new mongoose.Schema(
  {
    player: { type: mongoose.Schema.Types.ObjectId, ref: "Player", required: true },
    selectionDate: { type: Date, default: Date.now },
    note: { type: String, trim: true, default: "", maxlength: 300 },
  },
  { _id: false }
);

const squadSchema = new mongoose.Schema(
  {
    date: {
      type: String, // "YYYY-MM-DD"
      required: true,
      match: /^\d{4}-\d{2}-\d{2}$/,
    },
    sport: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    locked: {
      type: Boolean,
      default: false,
    },
    lockedAt: {
      type: Date,
      default: null,
    },
    lockedBy: {
      type: String,
      trim: true,
      default: "",
      maxlength: 120,
    },
    members: {
      type: [squadMemberSchema],
      default: [],
    },
    createdBy: {
      type: String,
      trim: true,
      default: "",
      maxlength: 120,
    },
  },
  { timestamps: true }
);

// Index for quick lookup by date and sport
squadSchema.index({ date: 1, sport: 1 });

// Unique compound index to prevent same player in multiple unlocked squads per date
squadSchema.index(
  { date: 1, "members.player": 1 },
  {
    unique: true,
    name: "unique_player_per_date",
    partialFilterExpression: {
      locked: { $ne: true },
      "members.player": { $exists: true },
    },
  }
);

// Validate max 5 members before save
squadSchema.pre("save", async function () {
  if (this.members && this.members.length > 5) {
    throw new Error("A squad cannot have more than 5 players.");
  }

  // Check for duplicate players in the same squad
  const playerIds = this.members.map((m) => String(m.player));
  const uniqueIds = new Set(playerIds);
  if (playerIds.length !== uniqueIds.size) {
    throw new Error("Duplicate players in the same squad.");
  }
});

// Instance method to check if a player can be added
squadSchema.methods.canAddPlayer = async function (playerId) {
  if (this.locked) {
    return { allowed: false, reason: "This squad is locked." };
  }

  if (this.members.length >= 5) {
    return { allowed: false, reason: "Squad is full (5 players maximum)." };
  }

  // Check if player already in this squad
  const existingIndex = this.members.findIndex(
    (m) => String(m.player) === String(playerId)
  );
  if (existingIndex >= 0) {
    return { allowed: false, reason: "Player is already in this squad." };
  }

  // Check if player is in another squad on same date (locked or unlocked)
  const otherSquad = await mongoose
    .model("Squad")
    .findOne({
      date: this.date,
      _id: { $ne: this._id },
      "members.player": playerId,
    })
    .select("_id members.player");

  if (otherSquad) {
    return {
      allowed: false,
      reason: "Player is already in another squad for this date.",
    };
  }

  return { allowed: true };
};

const Squad = mongoose.model("Squad", squadSchema);

export default Squad;