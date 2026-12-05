import express from "express";
import mongoose from "mongoose";

import Squad from "../models/Squad.js";
import Player from "../models/Player.js";
import {
  authenticate,
  authorizeRoles,
} from "../middleware/auth.js";
import {
  evaluatePlayers,
  getPlayerSportAverage,
} from "../utils/readiness.js";
import { todayString, isPastDate } from "../utils/date.js";

const router = express.Router();

router.use(authenticate);

const validId = (id) => mongoose.isValidObjectId(id);

const playerHasSport = (player, sport) => {
  const sportLower = String(sport).toLowerCase();
  const sports = [player.sport, ...(player.sports || [])].filter(Boolean);
  return sports.some((s) => String(s).toLowerCase() === sportLower);
};

// Check if coach has access to the sport
function coachHasSportAccess(req, sport) {
  const assignedSports = req.user.assignedSports || [];
  const sportLower = String(sport).toLowerCase();
  return assignedSports.some(
    (s) => String(s).toLowerCase() === sportLower
  );
}

// Check if player is absent on a given date
async function isPlayerAbsent(playerId, dateStr) {
  const AttendanceSession = (await import("../models/AttendanceSession.js")).default;
  const Attendance = (await import("../models/Attendance.js")).default;

  const session = await AttendanceSession.findOne({ date: dateStr });
  if (!session || session.status !== "Closed") {
    return false; // No closed session = not absent
  }

  const record = await Attendance.findOne({
    player: playerId,
    session: session._id,
    status: "Absent",
  }).select("_id").lean();

  return !!record;
}

// GET /api/squads/my - Get my squad status (for players)
router.get("/my", authorizeRoles("player"), async (req, res) => {
  try {
    const today = todayString();
    const playerId = req.user.player;

    if (!playerId) {
      return res.status(404).json({ message: "No player profile linked." });
    }

    const player = await Player.findById(playerId).select("sport sports");
    if (!player) {
      return res.status(404).json({ message: "Player not found." });
    }

    const playerSports = [...new Set([player.sport, ...(player.sports || [])].filter(Boolean))];

    const squads = await Squad.find({
      date: today,
      sport: { $in: playerSports },
    }).select("date sport locked members");

    const myStatus = squads.map((squad) => ({
      date: squad.date,
      sport: squad.sport,
      inSquad: squad.members.some((m) => String(m.player) === String(playerId)),
      locked: squad.locked,
    }));

    res.json({ playerId: String(playerId), squads: myStatus });
  } catch (error) {
    console.error("Load my squad status error:", error.message);
    res.status(500).json({ message: "Failed to load squad status." });
  }
});

// GET /api/squads - List all squads (for admin, coach, scout)
router.get("/", authorizeRoles("admin", "coach", "scout"), async (req, res) => {
  try {
    const query = {};

    if (req.user.role === "coach") {
      const assignedSports = req.user.assignedSports || [];
      if (!assignedSports.length) {
        return res.json([]);
      }
      query.sport = { $in: assignedSports };
    }

    const squads = await Squad.find(query)
      .populate("members.player", "playerId firstName lastName photo sport sports")
      .sort({ date: -1, sport: 1 });

    res.json(squads);
  } catch (error) {
    console.error("Load squads error:", error.message);
    res.status(500).json({ message: "Failed to load squads." });
  }
});

// GET /api/squads/eligible - Get eligible players for a date
router.get("/eligible", authorizeRoles("admin", "coach", "scout"), async (req, res) => {
  try {
    const { sport, date } = req.query;

    if (!sport || !date) {
      return res.status(400).json({
        message: "Sport and date are required.",
      });
    }

    // Validate date format
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ message: "Invalid date format." });
    }

    // Check sport access
    if (req.user.role === "coach" && !coachHasSportAccess(req, sport)) {
      return res.status(403).json({
        message: "You do not have access to this sport.",
      });
    }

    // Check if date is in the past
    if (isPastDate(date)) {
      return res.status(400).json({
        message: "Cannot select squad for a past date.",
      });
    }

    // Get Ready players in the sport
    const { evaluations } = await evaluatePlayers({
      sports: [sport],
      select: "playerId firstName lastName age sport sports position photo status",
    });

    const readyPlayers = evaluations
      .filter((e) => e.ready && e.player.status === "Active")
      .map((e) => e.player);

    // Check for existing squad
    const existingSquad = await Squad.findOne({ date, sport });

    // Build eligible list with sport-specific averages
    const eligiblePlayers = [];

    for (const player of readyPlayers) {
      const playerId = player._id;

      // Check if already in another squad on the same date (locked or unlocked)
      const otherSquad = await Squad.findOne({
        date,
        ...(existingSquad ? { _id: { $ne: existingSquad._id } } : {}),
        "members.player": playerId,
      }).select("_id").lean();

      if (otherSquad) continue;

      // Check if absent on this date
      const absent = await isPlayerAbsent(playerId, date);
      if (absent) continue;

      // Get sport-specific average
      const avgScore = await getPlayerSportAverage(playerId, sport);

      eligiblePlayers.push({
        _id: player._id,
        playerId: player.playerId,
        firstName: player.firstName,
        lastName: player.lastName,
        age: player.age,
        position: player.position,
        photo: player.photo,
        sport: player.sport,
        sports: player.sports,
        avgScore,
      });
    }

    // Sort by avgScore descending (null scores last)
    eligiblePlayers.sort((a, b) => {
      if (a.avgScore === null && b.avgScore === null) return 0;
      if (a.avgScore === null) return 1;
      if (b.avgScore === null) return -1;
      return b.avgScore - a.avgScore;
    });

    res.json({
      sport,
      date,
      eligibleCount: eligiblePlayers.length,
      isShort: eligiblePlayers.length < 5,
      hasMoreThanFive: eligiblePlayers.length > 5,
      suggestedTopIds: eligiblePlayers.slice(0, 5).map((p) => String(p._id)),
      players: eligiblePlayers,
    });
  } catch (error) {
    console.error("Load eligible players error:", error.message);
    res.status(500).json({ message: "Failed to load eligible players." });
  }
});

// GET /api/squads/:sport/:date - Get squad for specific sport/date
router.get("/:sport/:date", authorizeRoles("admin", "coach", "scout"), async (req, res) => {
  try {
    const { sport, date } = req.params;

    // Validate date format
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ message: "Invalid date format." });
    }

    // Check sport access
    if (req.user.role === "coach" && !coachHasSportAccess(req, sport)) {
      return res.status(403).json({
        message: "You do not have access to this sport.",
      });
    }

    const squad = await Squad.findOne({ date, sport })
      .populate("members.player", "playerId firstName lastName age photo sport sports")
      .lean();

    if (!squad) {
      return res.json({ date, sport, members: [], locked: false, isShort: false });
    }

    // Add avgScore for each member
    const membersWithAvg = (
      await Promise.all(
        (squad.members || []).map(async (m) => {
          if (!m.player) return null;
          const avgScore = await getPlayerSportAverage(m.player._id, sport);
          return {
            ...m,
            player: {
              ...m.player,
              avgScore,
            },
            avgScore,
          };
        })
      )
    ).filter(Boolean);

    res.json({
      _id: squad._id,
      date: squad.date,
      sport: squad.sport,
      locked: squad.locked,
      lockedAt: squad.lockedAt,
      lockedBy: squad.lockedBy,
      members: membersWithAvg,
      isShort: membersWithAvg.length < 5,
      createdAt: squad.createdAt,
    });
  } catch (error) {
    console.error("Load squad error:", error.message);
    res.status(500).json({ message: "Failed to load squad." });
  }
});

// POST /api/squads - Create new squad
router.post("/", authorizeRoles("admin", "coach"), async (req, res) => {
  try {
    const { sport, date, memberIds } = req.body;

    if (!sport || !date) {
      return res.status(400).json({
        message: "Sport and date are required.",
      });
    }

    // Validate date format
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ message: "Invalid date format." });
    }

    // Check sport access
    if (req.user.role === "coach" && !coachHasSportAccess(req, sport)) {
      return res.status(403).json({
        message: "You can only create squads for your assigned sports.",
      });
    }

    // Check if date is in the past
    if (isPastDate(date)) {
      return res.status(400).json({
        message: "Cannot select squad for a past date.",
      });
    }

    // Check if squad already exists
    const existingSquad = await Squad.findOne({ date, sport });
    if (existingSquad) {
      return res.status(409).json({
        message: `A squad already exists for ${sport} on ${date}.`,
      });
    }

    // Validate member IDs
    if (!Array.isArray(memberIds) || memberIds.length === 0) {
      return res.status(400).json({
        message: "At least one player must be selected.",
      });
    }

    if (memberIds.length > 5) {
      return res.status(400).json({
        message: "Maximum 5 players per squad.",
      });
    }

    // Validate all player IDs
    const uniqueMemberIds = [...new Set(memberIds.map(String))];
    for (const id of uniqueMemberIds) {
      if (!validId(id)) {
        return res.status(400).json({
          message: "Invalid player ID found.",
        });
      }
    }

    // Verify all selected players are Active, Ready, belong to the sport, and not Absent
    const { evaluations } = await evaluatePlayers({
      playerIds: uniqueMemberIds,
      sports: [sport],
      select: "status sport sports",
    });

    const readyIds = new Set(
      evaluations
        .filter((e) => e.ready && e.player.status === "Active" && playerHasSport(e.player, sport))
        .map((e) => String(e.player._id))
    );

    for (const id of uniqueMemberIds) {
      if (!readyIds.has(id)) {
        return res.status(400).json({
          message: "All selected players must be Active, Ready, and registered in this sport.",
        });
      }
      if (await isPlayerAbsent(id, date)) {
        return res.status(400).json({
          message: "Cannot add a player who is marked Absent on this date.",
        });
      }
    }

    const conflict = await Squad.findOne({
      date,
      "members.player": { $in: uniqueMemberIds },
    }).select("_id sport").lean();

    if (conflict) {
      return res.status(409).json({
        message: `One or more selected players are already in another squad (${conflict.sport}) for this date.`,
      });
    }

    // Build members array
    const members = uniqueMemberIds.map((id) => ({
      player: new mongoose.Types.ObjectId(id),
      selectionDate: new Date(),
      note: "",
    }));

    const squad = await Squad.create({
      date,
      sport,
      members,
      createdBy: req.user.username || "Unknown",
    });

    await squad.populate("members.player", "playerId firstName lastName age photo sport sports");

    res.status(201).json(squad);
  } catch (error) {
    if (["ValidationError", "CastError"].includes(error.name)) {
      return res.status(400).json({ message: "Invalid squad details." });
    }
    console.error("Create squad error:", error.message);
    res.status(500).json({ message: "Failed to create squad." });
  }
});

// PATCH /api/squads/:id - Add/remove players from squad
router.patch("/:id", authorizeRoles("admin", "coach"), async (req, res) => {
  try {
    const { action, playerId } = req.body;

    if (!validId(req.params.id)) {
      return res.status(400).json({ message: "Invalid squad ID." });
    }

    const squad = await Squad.findById(req.params.id);
    if (!squad) {
      return res.status(404).json({ message: "Squad not found." });
    }

    if (squad.locked) {
      return res.status(403).json({
        message: "Cannot modify a locked squad.",
      });
    }

    // Check sport access
    if (req.user.role === "coach" && !coachHasSportAccess(req, squad.sport)) {
      return res.status(403).json({
        message: "You do not have access to this squad.",
      });
    }

    if (!["add", "remove"].includes(action)) {
      return res.status(400).json({ message: "Action must be 'add' or 'remove'." });
    }

    if (!validId(playerId)) {
      return res.status(400).json({ message: "Invalid player ID." });
    }

    const player = await Player.findById(playerId).select("status sport sports");
    if (!player) {
      return res.status(404).json({ message: "Player not found." });
    }

    // Check if already in squad
    const existingIndex = squad.members.findIndex(
      (m) => String(m.player) === String(playerId)
    );

    if (action === "add") {
      if (player.status !== "Active") {
        return res.status(400).json({ message: "Cannot add inactive player to squad." });
      }

      if (!playerHasSport(player, squad.sport)) {
        return res.status(400).json({ message: `Player is not registered in ${squad.sport}.` });
      }

      if (squad.members.length >= 5) {
        return res.status(400).json({ message: "Squad is full (5 players maximum)." });
      }

      if (existingIndex >= 0) {
        return res.status(400).json({ message: "Player is already in the squad." });
      }

      const { evaluations } = await evaluatePlayers({
        playerIds: [player._id],
        sports: [squad.sport],
        select: "_id",
      });

      if (!evaluations.length || !evaluations[0].ready) {
        return res.status(400).json({ message: "Player does not meet Trial Readiness criteria." });
      }

      // Check if in another squad on same date (locked or unlocked)
      const otherSquad = await Squad.findOne({
        date: squad.date,
        _id: { $ne: squad._id },
        "members.player": playerId,
      }).select("sport").lean();

      if (otherSquad) {
        return res.status(400).json({
          message: `Player is already in another squad (${otherSquad.sport}) for this date.`,
        });
      }

      // Check if absent on this date
      const absent = await isPlayerAbsent(playerId, squad.date);
      if (absent) {
        return res.status(400).json({
          message: "Cannot add absent player to squad.",
        });
      }

      squad.members.push({
        player: playerId,
        selectionDate: new Date(),
        note: "",
      });
    }

    if (action === "remove") {
      if (existingIndex < 0) {
        return res.status(400).json({ message: "Player is not in the squad." });
      }

      squad.members.splice(existingIndex, 1);
    }

    await squad.save();
    await squad.populate("members.player", "playerId firstName lastName age photo sport sports");

    res.json(squad);
  } catch (error) {
    if (["ValidationError", "CastError"].includes(error.name)) {
      return res.status(400).json({ message: "Invalid squad details." });
    }
    console.error("Update squad error:", error.message);
    res.status(500).json({ message: "Failed to update squad." });
  }
});

// POST /api/squads/:id/lock - Lock a squad
router.post("/:id/lock", authorizeRoles("admin", "coach"), async (req, res) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({ message: "Invalid squad ID." });
    }

    const squad = await Squad.findById(req.params.id);
    if (!squad) {
      return res.status(404).json({ message: "Squad not found." });
    }

    if (squad.locked) {
      return res.status(400).json({
        message: "Squad is already locked.",
      });
    }

    // Check sport access
    if (req.user.role === "coach" && !coachHasSportAccess(req, squad.sport)) {
      return res.status(403).json({
        message: "You do not have access to this squad.",
      });
    }

    squad.locked = true;
    squad.lockedAt = new Date();
    squad.lockedBy = req.user.username || "Unknown";

    await squad.save();
    await squad.populate("members.player", "playerId firstName lastName age photo sport sports");

    res.json({
      message: "Squad locked successfully.",
      squad,
      memberCount: squad.members.length,
      isShort: squad.members.length < 5,
    });
  } catch (error) {
    if (["ValidationError", "CastError"].includes(error.name)) {
      return res.status(400).json({ message: "Invalid squad ID." });
    }
    console.error("Lock squad error:", error.message);
    res.status(500).json({ message: "Failed to lock squad." });
  }
});

export default router;